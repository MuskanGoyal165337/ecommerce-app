import { NextRequest, NextResponse } from 'next/server';
import connectToDatabase from '@/lib/mongodb';
import User from '@/models/User';
import { getCurrentUser } from '@/lib/auth';

export async function POST(request: NextRequest) {
  try {
    const user = await getCurrentUser();
    
    if (!user) {
      return NextResponse.json(
        { error: 'Please login to add to wishlist' },
        { status: 401 }
      );
    }

    await connectToDatabase();

    const { productId } = await request.json();

    if (!productId) {
      return NextResponse.json(
        { error: 'Product ID is required' },
        { status: 400 }
      );
    }

    await User.findByIdAndUpdate(
      user.userId,
      { $addToSet: { wishlist: productId } },
      { new: true }
    );

    return NextResponse.json({
      success: true,
      message: 'Added to wishlist',
    });
  } catch (error) {
    console.error('Add to wishlist error:', error);
    return NextResponse.json(
      { error: 'Failed to add to wishlist' },
      { status: 500 }
    );
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const user = await getCurrentUser();
    
    if (!user) {
      return NextResponse.json(
        { error: 'Please login to manage wishlist' },
        { status: 401 }
      );
    }

    await connectToDatabase();

    const { productId } = await request.json();

    if (!productId) {
      return NextResponse.json(
        { error: 'Product ID is required' },
        { status: 400 }
      );
    }

    await User.findByIdAndUpdate(
      user.userId,
      { $pull: { wishlist: productId } },
      { new: true }
    );

    return NextResponse.json({
      success: true,
      message: 'Removed from wishlist',
    });
  } catch (error) {
    console.error('Remove from wishlist error:', error);
    return NextResponse.json(
      { error: 'Failed to remove from wishlist' },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    const user = await getCurrentUser();
    
    if (!user) {
      return NextResponse.json(
        { error: 'Please login to view wishlist' },
        { status: 401 }
      );
    }

    await connectToDatabase();

    const userData = await User.findById(user.userId)
      .populate('wishlist')
      .lean();

    return NextResponse.json({
      success: true,
      data: userData?.wishlist || [],
    });
  } catch (error) {
    console.error('Get wishlist error:', error);
    return NextResponse.json(
      { error: 'Failed to get wishlist' },
      { status: 500 }
    );
  }
}

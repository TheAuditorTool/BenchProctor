<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ReviewReviewsController
{
    public function reviewReviews(Request $request)
    {
        $userInput = $request->header('Accept', '');
        $data = vsprintf('%1$s', [$userInput]);
        $html = \Illuminate\Support\Facades\Blade::render('<div class="comment">{{ $comment }}</div>', ['comment' => $data]);
        return response($html)->header('Content-Type', 'text/html');
    }
}

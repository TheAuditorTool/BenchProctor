<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class MergeReviewsController
{
    public function mergeReviews(Request $request)
    {
        $userInput = $request->header('Host', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        ['value' => $data] = ['value' => $userInput];
        $digest = hash_hmac('sha256', (string)$data, (string) getenv('DIGEST_KEY'));
        return response()->json(['digest' => $digest], 200);
    }
}

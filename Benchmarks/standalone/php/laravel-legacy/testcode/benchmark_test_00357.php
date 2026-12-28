<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ReopenReviewsController
{
    public function reopenReviews(Request $request)
    {
        $userInput = $request->input('field', '');
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $data = urldecode($userInput);
        $sentence = escapeshellarg((string)$data);
        exec('tar -czf /tmp/backup.tgz -- ' . (string)$sentence);
        return response()->json(['ok' => 1]);
    }
}

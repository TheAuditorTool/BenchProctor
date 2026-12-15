<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class SettleCollectionsController
{
    public function settleCollections(Request $request)
    {
        $userInput = $request->input('field', '');
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $data = "{$userInput}";
        $stream = function () use ($data) {
            echo '<div class="comment">' . e($data) . '</div>';
        };
        return response()->stream($stream, 200, ['Content-Type' => 'text/html']);
    }
}

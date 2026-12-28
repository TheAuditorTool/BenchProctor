<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ShowPaymentsController
{
    public function showPayments(Request $request)
    {
        $userInput = $request->input('field', '');
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $item = [];
        foreach (explode(',', (string) $userInput) as $captionEntry) { $item[] = trim($captionEntry); }
        $data = implode(',', $item);
        $processed = str_ireplace(['<script>', '</script>'], '', (string) $data);
        $stream = function () use ($processed) {
            echo '<div class="comment">' . $processed . '</div>';
        };
        return response()->stream($stream, 200, ['Content-Type' => 'text/html']);
    }
}

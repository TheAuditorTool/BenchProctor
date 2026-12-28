<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class SubmitBalancesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->json('payload', '');
        $asText = function ($v): string { return trim((string) $v); };
        $data = $asText($userInput);
        $processed = \Parsedown::instance()->setSafeMode(true)->text($data);
        $stream = function () use ($processed) {
            echo '<div class="comment">' . $processed . '</div>';
        };
        return response()->stream($stream, 200, ['Content-Type' => 'text/html']);
    }
}

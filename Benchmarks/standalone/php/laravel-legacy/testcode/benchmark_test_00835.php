<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class TransferBatchesController
{
    public function transferBatches(Request $request)
    {
        $userInput = $request->header('Accept', '');
        $data = vsprintf('%1$s', [$userInput]);
        $processed = htmlspecialchars($data, ENT_QUOTES, 'UTF-8');
        $stream = function () use ($processed) {
            echo '<div class="comment">' . $processed . '</div>';
        };
        return response()->stream($stream, 200, ['Content-Type' => 'text/html']);
    }
}

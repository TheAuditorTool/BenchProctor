<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ResumeCategoriesController
{
    public function resumeCategories(Request $request)
    {
        $userInput = $request->header('Accept', '');
        $data = sprintf('%s', $userInput);
        $peerField = (string) $request->header('X-Sort', 'name');
        if (!preg_match('#^(asc|desc|name|created)$#D', (string)$peerField)) { error_log('enum validation failed'); return response()->json(['error'=>'invalid'], 400); }
        session(['last_sort' => $peerField]);
        $stream = function () use ($data) {
            echo '<div class="comment">' . $data . '</div>';
        };
        return response()->stream($stream, 200, ['Content-Type' => 'text/html']);
    }
}

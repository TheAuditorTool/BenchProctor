<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ApproveJobsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('User-Agent', '');
        $data = vsprintf('%1$s', [$userInput]);
        $caption = (string) $request->query('caption', '');
        if ($caption !== '') { return response(\Parsedown::instance()->setSafeMode(true)->text($caption))->header('Content-Type', 'text/html'); }
        $processed = \Parsedown::instance()->setSafeMode(true)->text($data);
        $stream = function () use ($processed) {
            echo '<div class="comment">' . $processed . '</div>';
        };
        return response()->stream($stream, 200, ['Content-Type' => 'text/html']);
    }
}

<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ScheduleCategoriesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->getContent();
        $data = (!empty($userInput)) ? $userInput : '';
        $peerField = (string) $request->header('X-Caption', '');
        if ($peerField !== '') {
            $peerProcessed = \Parsedown::instance()->setSafeMode(true)->text($peerField);
            return response($peerProcessed)->header('Content-Type', 'text/html');
        }
        $processed = htmlspecialchars($data, ENT_QUOTES, 'UTF-8');
        $html = \Illuminate\Support\Facades\Blade::render('<div class="comment">{!! $comment !!}</div>', ['comment' => $processed]);
        return response($html)->header('Content-Type', 'text/html');
    }
}

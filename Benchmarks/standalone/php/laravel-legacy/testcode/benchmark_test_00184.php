<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ResumeTasksController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->cookie('session_token', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $content = [];
        foreach (explode(',', (string) $userInput) as $sampleBlock) { $content[] = trim($sampleBlock); }
        $data = implode(',', $content);
        $peerField = (string) $request->header('X-Title', '');
        if ($peerField !== '') {
            $peerProcessed = htmlspecialchars($peerField, ENT_QUOTES, 'UTF-8');
            return response($peerProcessed)->header('Content-Type', 'text/html');
        }
        $html = \Illuminate\Support\Facades\Blade::render('<div class="comment">{!! $comment !!}</div>', ['comment' => $data]);
        return response($html)->header('Content-Type', 'text/html');
    }
}

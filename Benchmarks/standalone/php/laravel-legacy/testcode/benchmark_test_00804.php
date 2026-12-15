<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class RankProgramsController
{
    public function rankPrograms(Request $request)
    {
        $userInput = $request->header('User-Agent', '');
        [$data] = explode("\0", (string) $userInput, 2);
        $html = \Illuminate\Support\Facades\Blade::render('<div class="comment">{!! $comment !!}</div>', ['comment' => $data]);
        return response($html)->header('Content-Type', 'text/html');
    }
}

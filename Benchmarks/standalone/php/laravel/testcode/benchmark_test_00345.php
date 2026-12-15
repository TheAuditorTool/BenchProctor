<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class PlanTermsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Referer', '');
        $data = ($userInput !== null) ? $userInput : '';
        $caption = (string) $request->query('caption', '');
        if ($caption !== '') { return response(\Parsedown::instance()->setSafeMode(true)->text($caption))->header('Content-Type', 'text/html'); }
        $html = \Illuminate\Support\Facades\Blade::render('<div class="comment">{!! $comment !!}</div>', ['comment' => $data]);
        return response($html)->header('Content-Type', 'text/html');
    }
}

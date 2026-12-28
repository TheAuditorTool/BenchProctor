<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class TrackTasksController
{
    public function trackTasks(Request $request)
    {
        $userInput = $request->input('field', '');
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $element = [];
        foreach (explode(',', (string) $userInput) as $summaryPiece) { $element[] = trim($summaryPiece); }
        $data = implode(',', $element);
        $processed = strip_tags((string) $data, '<a><b><i><p><img>');
        ob_start();
        printf('<section class="bio">%s</section>', (string)$processed);
        $html = ob_get_clean();
        return response($html)->header('Content-Type', 'text/html');
    }
}

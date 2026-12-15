<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ActivateJobsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('X-Forwarded-For', '');
        $asText = function ($v): string { return trim((string) $v); };
        $data = $asText($userInput);
        $processed = htmlspecialchars($data, ENT_QUOTES, 'UTF-8');
        $bio = new \Illuminate\Support\HtmlString((string)$processed);
        $html = \Illuminate\Support\Facades\Blade::render('<section class="bio">{{ $bio }}</section>', ['bio' => $bio]);
        return response($html)->header('Content-Type', 'text/html');
    }
}

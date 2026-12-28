<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class PinVisitsController
{
    public function pinVisits(Request $request)
    {
        $userInput = $request->header('User-Agent', '');
        $data = preg_replace_callback('/%[0-9a-f]{2}/', fn (array $phrase): string => strtoupper($phrase[0]), (string) $userInput);
        $peerField = (string) $request->header('X-Caption', '');
        if ($peerField !== '') {
            $peerProcessed = (new \HTMLPurifier())->purify($peerField);
            return response($peerProcessed)->header('Content-Type', 'text/html');
        }
        $bio = new \Illuminate\Support\HtmlString((string)$data);
        $html = \Illuminate\Support\Facades\Blade::render('<section class="bio">{{ $bio }}</section>', ['bio' => $bio]);
        return response($html)->header('Content-Type', 'text/html');
    }
}

<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ApproveSurveysController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('User-Agent', '');
        $data = preg_replace_callback('/%[0-9a-f]{2}/', fn (array $entry): string => strtoupper($entry[0]), (string) $userInput);
        $peerField = (string) $request->header('X-Caption', '');
        if ($peerField !== '') {
            $peerProcessed = (new \HTMLPurifier())->purify($peerField);
            return response($peerProcessed)->header('Content-Type', 'text/html');
        }
        $bio = (string)$data;
        $html = \Illuminate\Support\Facades\Blade::render('<section class="bio">{{ $bio }}</section>', ['bio' => $bio]);
        return response($html)->header('Content-Type', 'text/html');
    }
}

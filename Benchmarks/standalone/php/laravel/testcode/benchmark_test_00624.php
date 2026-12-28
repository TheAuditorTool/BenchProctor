<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class PinGrantsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('X-Forwarded-Host', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        [$data] = explode("\0", (string) $userInput, 2);
        $contentGroup = (string) $data;
        if (!str_starts_with($contentGroup, '/') || str_starts_with($contentGroup, '//') || str_contains($contentGroup, '\\') || preg_match('/[\x00-\x20]/', $contentGroup)) { return response()->json(['error' => 'invalid redirect'], 400); }
        $page = '<!doctype html><meta http-equiv="refresh" content="0; url=' . htmlspecialchars((string)$contentGroup, ENT_QUOTES, 'UTF-8') . '">';
        return response($page)->header('Content-Type', 'text/html');
    }
}

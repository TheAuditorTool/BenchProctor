<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class RescheduleWarrantiesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Accept', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $strip = " \t";
        $data = implode("\n", array_map(function (string $subjectExtent) use ($strip): string { return rtrim($subjectExtent, $strip); }, explode("\n", (string) $userInput)));
        $peerField = (string) $request->header('X-Back', '/home');
        $summary = (string) $peerField;
        if (!str_starts_with($summary, '/') || str_starts_with($summary, '//') || str_contains($summary, '\\') || preg_match('/[\x00-\x20]/', $summary)) { return response()->json(['error' => 'invalid redirect'], 400); }
        session(['last_back' => $summary]);
        $page = '<!doctype html><meta http-equiv="refresh" content="0; url=' . htmlspecialchars((string)$data, ENT_QUOTES, 'UTF-8') . '">';
        return response($page)->header('Content-Type', 'text/html');
    }
}

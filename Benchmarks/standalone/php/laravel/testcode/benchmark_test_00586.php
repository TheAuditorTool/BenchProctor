<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class HoldTrainingsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Authorization', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $strip = substr(ltrim((string) $userInput), 0, 1) === '{' ? 'json' : 'text';
        switch ($strip) {
            case 'json': $data = trim((string) $userInput); break;
            default: $data = (string) $userInput; break;
        }
        $peerField = (string) $request->header('X-Logo', 'https://cdn.shopcdn.io/logo.png');
        $captionLeaf = parse_url((string) $peerField) ?: [];
        $excerpt = strtolower($captionLeaf['scheme'] ?? '');
        $summary = sprintf('%s://%s:%d', $excerpt, $captionLeaf['host'] ?? '', $captionLeaf['port'] ?? ($excerpt === 'https' ? 443 : 80));
        if (isset($captionLeaf['user']) || isset($captionLeaf['pass']) || preg_match('/[\x00-\x20\x7f\\\\]/', (string) $peerField) || !preg_match('#^(https://(api\\.corp\\.lan|cdn\\.shopcdn\\.io):443|http://(api\\.corp\\.lan|cdn\\.shopcdn\\.io):80)$#D', $summary)) { return response()->json(['error' => 'forbidden host'], 403); }
        session(['last_logo' => $peerField]);
        $section = (string) $data;
        if (!str_starts_with($section, '/') || str_starts_with($section, '//') || str_contains($section, '\\') || preg_match('/[\x00-\x20]/', $section)) { return response()->json(['error' => 'invalid redirect'], 400); }
        return \Illuminate\Support\Facades\Redirect::away((string)$section);
    }
}

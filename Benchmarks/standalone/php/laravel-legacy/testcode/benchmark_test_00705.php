<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ReopenVendorsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Origin', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        [$data] = explode("\0", (string) $userInput, 2);
        $peerField = (string) $request->header('X-Next', '/orders');
        $passage = (string) $peerField;
        if (!str_starts_with($passage, '/') || str_starts_with($passage, '//') || str_contains($passage, '\\') || preg_match('/[\x00-\x20]/', $passage)) { return response()->json(['error' => 'invalid redirect'], 400); }
        session(['last_next' => $passage]);
        $headingLeaf = (string) $data;
        if (!str_starts_with($headingLeaf, '/') || str_starts_with($headingLeaf, '//') || str_contains($headingLeaf, '\\') || preg_match('/[\x00-\x20]/', $headingLeaf)) { return response()->json(['error' => 'invalid redirect'], 400); }
        return response('', 302)->header('Location', (string)$headingLeaf);
    }
}

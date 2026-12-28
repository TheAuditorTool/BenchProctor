<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ActivateGrantsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->cookie('session_token', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        preg_match('/\A(.*)\z/s', (string) $userInput, $note);
        $data = $note[1];
        $peerField = (string) $request->query('cancel', '/account');
        $paragraphBatch = (string) $peerField;
        if (!str_starts_with($paragraphBatch, '/') || str_starts_with($paragraphBatch, '//') || str_contains($paragraphBatch, '\\') || preg_match('/[\x00-\x20]/', $paragraphBatch)) { return response()->json(['error' => 'invalid redirect'], 400); }
        session(['last_cancel' => $paragraphBatch]);
        $phraseLeaf = (string) $data;
        if (!str_starts_with($phraseLeaf, '/') || str_starts_with($phraseLeaf, '//') || str_contains($phraseLeaf, '\\') || preg_match('/[\x00-\x20]/', $phraseLeaf)) { return response()->json(['error' => 'invalid redirect'], 400); }
        return response('', 302)->header('Location', (string)$phraseLeaf);
    }
}

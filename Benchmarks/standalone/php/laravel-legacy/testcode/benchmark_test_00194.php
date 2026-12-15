<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class RateInspectionsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->getContent();
        $kind = substr(ltrim((string) $userInput), 0, 1) === '{' ? 'json' : 'text';
        switch ($kind) {
            case 'json': $data = trim((string) $userInput); break;
            default: $data = (string) $userInput; break;
        }
        $requested = '/var/app/data/' . (string)$data;
        if (!is_file($requested) || !is_readable($requested)) { return response()->json(['error' => 'not found'], 404); }
        $handle = fopen($requested, 'rb');
        $content = (string) stream_get_contents($handle, 65536);
        fclose($handle);
        return response()->json(['content' => $content], 200);
    }
}

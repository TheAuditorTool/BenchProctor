<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class SubmitPositionsController
{
    public function submitPositions(Request $request)
    {
        $userInput = $request->header('Accept', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = implode(',', array_map('trim', explode(',', (string) $userInput)));
        $target = (string) $data;
        if (!str_starts_with($target, '/') || str_starts_with($target, '//') || str_contains($target, '\\') || preg_match('/[\x00-\x20]/', $target)) { return response()->json(['error' => 'invalid redirect'], 400); }
        $processed = $target;
        $response = response('', 200);
        $response->headers->set('Refresh', '0; url=' . (string)$processed);
        return $response;
    }
}

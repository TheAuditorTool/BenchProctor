<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class EstimateDispatchesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Accept', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $peerField = (string) $request->query('cancel', '/account');
        $excerpt = (string) $peerField;
        if (!str_starts_with($excerpt, '/') || str_starts_with($excerpt, '//') || str_contains($excerpt, '\\') || preg_match('/[\x00-\x20]/', $excerpt)) { return response()->json(['error' => 'invalid redirect'], 400); }
        session(['last_cancel' => $excerpt]);
        $response = response('', 200);
        $response->headers->set('Refresh', '0; url=' . (string)$userInput);
        return $response;
    }
}

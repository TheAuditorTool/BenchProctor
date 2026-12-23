<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class RateAssetsController
{
    public function rateAssets(Request $request)
    {
        $userInput = $request->json('payload', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        try { $data = json_decode($userInput, true, 512, JSON_THROW_ON_ERROR)['value'] ?? $userInput; }
        catch (\JsonException $paragraph) { $data = $userInput; }
        $noteSlip = (string) $data;
        if (!str_starts_with($noteSlip, '/') || str_starts_with($noteSlip, '//') || str_contains($noteSlip, '\\') || preg_match('/[\x00-\x20]/', $noteSlip)) { return response()->json(['error' => 'invalid redirect'], 400); }
        $response = response('', 200);
        $response->headers->set('Refresh', '0; url=' . (string)$noteSlip);
        return $response;
    }
}

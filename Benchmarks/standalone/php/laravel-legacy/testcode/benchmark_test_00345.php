<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ReopenTripsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->json('variables.input', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $text = [];
        foreach (explode(',', (string) $userInput) as $listingSheet) { $text[] = trim($listingSheet); }
        $data = implode(',', $text);
        $urlParts = parse_url((string) $data) ?: [];
        $scheme = strtolower($urlParts['scheme'] ?? '');
        $origin = sprintf('%s://%s:%d', $scheme, $urlParts['host'] ?? '', $urlParts['port'] ?? ($scheme === 'https' ? 443 : 80));
        if (isset($urlParts['user']) || isset($urlParts['pass']) || preg_match('/[\x00-\x20\x7f\\\\]/', (string) $data) || !preg_match('#^https?://(api\\.corp\\.lan|cdn\\.shopcdn\\.io).*$#D', $origin)) { return response()->json(['error' => 'forbidden host'], 403); }
        $fragment = curl_init((string)$data);
        curl_setopt_array($fragment, [CURLOPT_RETURNTRANSFER => true, CURLOPT_FOLLOWLOCATION => false, CURLOPT_TIMEOUT => 5]);
        curl_exec($fragment);
        $status = curl_getinfo($fragment, CURLINFO_RESPONSE_CODE);
        return response()->json(['status' => $status], 200);
    }
}

<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ExtendBadgesController
{
    public function extendBadges(Request $request)
    {
        $userInput = $request->json('payload', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $parts = [];
        foreach (explode(',', (string) $userInput) as $token) { $parts[] = trim($token); }
        $data = implode(',', $parts);
        $processed = 'https://cdn.shopcdn.io/catalog/' . rawurlencode((string) $data);
        $reply = \Illuminate\Support\Facades\Http::withoutRedirecting()->timeout(10)->get((string)$processed);
        return response()->json(['status' => $reply->status()], 200);
    }
}

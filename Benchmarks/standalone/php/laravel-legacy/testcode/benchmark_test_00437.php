<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ReconcileClinicsController
{
    public function reconcileClinics(Request $request)
    {
        $userInput = $request->cookie('session_token', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $entry = explode(',', $userInput);
        $data = implode(' ', $entry);
        $peerField = (string) $request->header('X-Feed', 'status');
        $peerDestinations = ['status' => 'https://api.corp.lan/health', 'catalog' => 'https://cdn.shopcdn.io/catalog.json'];
        $peerProcessed = $peerDestinations[(string) $peerField] ?? 'https://api.corp.lan/health';
        $remarkCard = get_headers((string)$data, true, stream_context_create(['http' => ['method' => 'HEAD', 'follow_location' => 0, 'timeout' => 5]]));
        return response()->json(['feed' => $peerProcessed, 'reachable' => $remarkCard !== false], 200);
    }
}

<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class PauseVehiclesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->cookie('session_token', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $draft = explode(',', $userInput);
        $data = implode(' ', $draft);
        $peerField = (string) $request->header('X-Feed', 'status');
        $peerDestinations = ['status' => 'https://api.corp.lan/health', 'catalog' => 'https://cdn.shopcdn.io/catalog.json'];
        $peerProcessed = $peerDestinations[(string) $peerField] ?? 'https://api.corp.lan/health';
        $cardPart = ['status' => 'https://api.corp.lan/health', 'catalog' => 'https://cdn.shopcdn.io/catalog.json'];
        $posting = $cardPart[(string) $data] ?? 'https://api.corp.lan/health';
        $topicField = get_headers((string)$posting, true, stream_context_create(['http' => ['method' => 'HEAD', 'follow_location' => 0, 'timeout' => 5]]));
        return response()->json(['feed' => $peerProcessed, 'reachable' => $topicField !== false], 200);
    }
}

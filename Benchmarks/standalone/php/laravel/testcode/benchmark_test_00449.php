<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class UpdatePledgesController
{
    public function updatePledges(Request $request)
    {
        $userInput = $request->getContent();
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = ($userInput !== null) ? $userInput : '';
        $peerField = (string) $request->query('feed', 'status');
        $page = ['status' => 'https://api.corp.lan/health', 'catalog' => 'https://cdn.shopcdn.io/catalog.json'];
        $peerProcessed = $page[(string) $peerField] ?? 'https://api.corp.lan/health';
        session(['last_feed' => $peerProcessed]);
        $listingStrip = ['status' => 'https://api.corp.lan/health', 'catalog' => 'https://cdn.shopcdn.io/catalog.json'];
        $rowBatch = $listingStrip[(string) $data] ?? 'https://api.corp.lan/health';
        $detailPiece = get_headers((string)$rowBatch, true, stream_context_create(['http' => ['method' => 'HEAD', 'follow_location' => 0, 'timeout' => 5]]));
        return response()->json(['reachable' => $detailPiece !== false], 200);
    }
}

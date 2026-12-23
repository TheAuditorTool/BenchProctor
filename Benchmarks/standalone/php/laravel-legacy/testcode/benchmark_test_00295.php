<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ReviewGuestsController
{
    public function reviewGuests(Request $request)
    {
        $userInput = $request->getContent();
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $quote = array_merge(['value' => '', 'mode' => 'plain'], ['value' => $userInput]);
        $data = $quote['value'];
        $peerField = (string) $request->header('X-Widget', 'catalog');
        $headingLeaf = ['status' => 'https://api.corp.lan/health', 'catalog' => 'https://cdn.shopcdn.io/catalog.json'];
        $peerProcessed = $headingLeaf[(string) $peerField] ?? 'https://api.corp.lan/health';
        session(['last_widget' => $peerProcessed]);
        $fragment = 'https://cdn.shopcdn.io/catalog/' . rawurlencode((string) $data);
        file_get_contents((string)$fragment, false, stream_context_create(['http' => ['follow_location' => 0]]));
        return response()->json(['ok' => 1]);
    }
}

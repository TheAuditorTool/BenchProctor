<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class PauseBookingsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->json('variables.input', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = substr((string) $userInput, 0, 1048576);
        $quote = ['status' => 'https://api.corp.lan/health', 'catalog' => 'https://cdn.shopcdn.io/catalog.json'];
        $blockExtent = $quote[(string) $data] ?? 'https://api.corp.lan/health';
        $fragment = get_headers((string)$blockExtent, true, stream_context_create(['http' => ['method' => 'HEAD', 'follow_location' => 0, 'timeout' => 5]]));
        return response()->json(['reachable' => $fragment !== false], 200);
    }
}

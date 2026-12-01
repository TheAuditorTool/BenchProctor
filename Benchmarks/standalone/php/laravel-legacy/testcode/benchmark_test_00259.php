<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class BenchmarkTest00259Controller
{
    public function __invoke(Request $request)
    {
        $userInput = $request->json('variables.input', '');
        $asText = function ($v): string { return trim((string) $v); };
        $data = $asText($userInput);
        $catalog = new \DOMDocument();
        $catalog->load('/var/app/data/catalog.xml');
        $item = $catalog->getElementById((string)$data);
        $price = $item->getAttribute('price');
        return response()->json(['ok' => 1]);
    }
}

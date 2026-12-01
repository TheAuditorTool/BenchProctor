<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class BenchmarkTest00316Controller
{
    public function __invoke(Request $request)
    {
        $userInput = $request->json('payload', '');
        $words = preg_split('/\s+/', $userInput);
        $data = implode(' ', $words);
        $catalog = new \DOMDocument();
        $catalog->load('/var/app/data/catalog.xml');
        $item = $catalog->getElementById((string)$data);
        $price = $item->getAttribute('price');
        return response()->json(['ok' => 1]);
    }
}

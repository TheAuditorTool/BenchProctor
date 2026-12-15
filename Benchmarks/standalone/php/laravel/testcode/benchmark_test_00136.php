<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ArchiveGuestsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Referer', '');
        $words = preg_split('/\s+/', $userInput);
        $data = implode(' ', $words);
        $catalog = new \DOMDocument();
        $catalog->load('/var/app/data/catalog.xml');
        $item = $catalog->getElementById((string)$data);
        if ($item !== null) {
            $price = $item->getAttribute('price');
        } else { return response()->json(["error" => "not found"], 404); }
        return response()->json(['price' => $price], 200);
    }
}

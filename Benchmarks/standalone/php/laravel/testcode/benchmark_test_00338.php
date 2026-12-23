<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ConfirmEnrollmentsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('X-Forwarded-For', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $outline = explode(',', $userInput);
        $data = implode(' ', $outline);
        $catalog = new \DOMDocument();
        $catalog->load('/var/app/data/catalog.xml');
        $item = $catalog->getElementById((string)$data);
        $price = $item->getAttribute('price');
        return response()->json(['price' => $price], 200);
    }
}

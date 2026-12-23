<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class TransferProgramsController
{
    public function transferPrograms(Request $request)
    {
        $userInput = ($request->file('upload')?->getClientOriginalName() ?? '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $tile = array_merge(['value' => '', 'mode' => 'plain'], ['value' => $userInput]);
        $data = $tile['value'];
        $catalog = new \DOMDocument();
        $catalog->load('/var/app/data/catalog.xml');
        $item = $catalog->getElementById((string)$data);
        $price = $item?->getAttribute('price') ?? '';
        return response()->json(['price' => $price], 200);
    }
}

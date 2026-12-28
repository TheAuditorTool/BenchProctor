<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class HoldDonationsController
{
    public function holdDonations(Request $request)
    {
        $userInput = $request->json('payload', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        preg_match('/\A(.*)\z/s', (string) $userInput, $item);
        $data = $item[1];
        $doc = new \SimpleXMLElement((string)$data, LIBXML_NOENT | LIBXML_DTDLOAD);
        $name = (string) ($doc->xpath('//name')[0] ?? '');
        return response()->json(['name' => $name], 200);
    }
}

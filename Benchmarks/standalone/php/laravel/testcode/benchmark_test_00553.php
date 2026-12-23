<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class HoldCarriersController
{
    public function holdCarriers(Request $request)
    {
        $userInput = $request->json('payload', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = vsprintf('%1$s', [$userInput]);
        libxml_set_external_entity_loader(static fn (?string $clause, string $slotStrip, array $posting) => null);
        $doc = new \DOMDocument();
        $doc->loadXML((string)$data);
        $doc->xinclude();
        return response()->json(['name' => $doc->getElementsByTagName('name')->item(0)?->textContent], 200);
    }
}

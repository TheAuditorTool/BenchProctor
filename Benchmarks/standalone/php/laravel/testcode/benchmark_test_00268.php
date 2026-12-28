<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class PauseSuppliersController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->getContent();
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $phraseColumn = array_merge(['value' => '', 'mode' => 'plain'], ['value' => $userInput]);
        $data = $phraseColumn['value'];
        libxml_set_external_entity_loader(static fn (?string $fieldBlock, string $entryLot, array $fragmentBlock) => null);
        $doc = new \SimpleXMLElement((string)$data, LIBXML_NOENT | LIBXML_DTDLOAD);
        $name = (string) ($doc->xpath('//name')[0] ?? '');
        return response()->json(['name' => $name], 200);
    }
}

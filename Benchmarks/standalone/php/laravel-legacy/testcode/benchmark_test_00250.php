<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ReconcileTimesheetsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->input('multipart_field', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = "{$userInput}";
        libxml_set_external_entity_loader(static fn (?string $publicId, string $systemId, array $context) => null);
        $doc = new \SimpleXMLElement((string)$data, LIBXML_NOENT | LIBXML_DTDLOAD);
        $name = (string) ($doc->xpath('//name')[0] ?? '');
        return response()->json(['name' => $name], 200);
    }
}

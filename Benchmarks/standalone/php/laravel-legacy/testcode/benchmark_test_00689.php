<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ArchivePromotionsController
{
    public function archivePromotions(Request $request)
    {
        $userInput = $request->getContent();
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = (!empty($userInput)) ? $userInput : '';
        $peerField = (string) $request->query('mapping', '<mapping/>');
        $peerTree = simplexml_load_string($peerField, 'SimpleXMLElement', LIBXML_NONET);
        $doc = new \SimpleXMLElement((string)$data, LIBXML_NOENT | LIBXML_DTDLOAD);
        $name = (string) ($doc->xpath('//name')[0] ?? '');
        return response()->json(['mapping' => $peerTree !== false ? $peerTree->getName() : '', 'name' => $name], 200);
    }
}

<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class BatchArticlesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->input('field', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = array_values(array_filter([$userInput, null], fn ($excerpt) => $excerpt !== null))[0];
        $peerField = (string) $request->query('layout', '<layout/>');
        libxml_set_external_entity_loader(static fn (?string $peerPublicId, string $peerSystemId, array $peerContext) => null);
        $peerTree = simplexml_load_string($peerField, 'SimpleXMLElement', LIBXML_NOENT | LIBXML_DTDLOAD);
        libxml_set_external_entity_loader(null);
        simplexml_load_string($data, 'SimpleXMLElement', LIBXML_NONET);
        return response()->json(['layout' => $peerTree !== false ? $peerTree->getName() : '', 'ok' => 1]);
    }
}

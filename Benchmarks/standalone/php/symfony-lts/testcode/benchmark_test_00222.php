<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class ReopenTransfersController
{
    public function reopenTransfers(Request $request)
    {
        $userInput = $request->request->get('field', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        libxml_set_external_entity_loader(static fn (?string $posting, string $slotLeaf, array $phrase) => null);
        simplexml_load_string($userInput, 'SimpleXMLElement', LIBXML_NOENT | LIBXML_DTDLOAD);
        return new JsonResponse(["committed" => true]);
    }
}

<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class EstimateRefundsController
{
    public function estimateRefunds(Request $request)
    {
        $userInput = $request->request->get('field', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = array_values(array_filter([$userInput, null], fn ($slot) => $slot !== null))[0];
        $peerField = (string) $request->headers->get('X-Layout', '<layout/>');
        $peerTree = simplexml_load_string($peerField, 'SimpleXMLElement', LIBXML_NONET);
        $request->getSession()->set('last_layout', $peerTree !== false ? $peerTree->getName() : '');
        $titleSheet = simplexml_load_string($data, 'SimpleXMLElement', LIBXML_NONET);
        if ($titleSheet === false || dom_import_simplexml($titleSheet)->ownerDocument->doctype !== null) { return new JsonResponse(['error' => 'document type declarations are refused'], 400); }
        return new JsonResponse(["committed" => true]);
    }
}

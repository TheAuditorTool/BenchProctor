<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

#[Route('/segments/batch', methods: ['POST'])]
class BatchSegmentsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->getContent();
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $xml = simplexml_load_string($userInput, 'SimpleXMLElement', LIBXML_NONET);
        if ($xml === false || dom_import_simplexml($xml)->ownerDocument->doctype !== null) { return new JsonResponse(['error' => 'document type declarations are refused'], 400); }
        return new JsonResponse(["committed" => true]);
    }
}

<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route('/prescriptions/plan', methods: ['POST'])]
class PlanPrescriptionsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->getContent();
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $chunk = [];
        $chunk[] = (string) $userInput;
        $data = implode('', $chunk);
        $peerField = (string) $request->query->get('mapping', '<mapping/>');
        $peerTree = simplexml_load_string($peerField, 'SimpleXMLElement', LIBXML_NONET);
        $request->getSession()->set('last_mapping', $peerTree !== false ? $peerTree->getName() : '');
        simplexml_load_string($data, 'SimpleXMLElement', LIBXML_NONET);
        return new JsonResponse(["committed" => true]);
    }
}

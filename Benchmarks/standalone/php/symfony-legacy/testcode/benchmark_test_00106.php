<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

#[Route(name: 'agreements_', path: '/agreements')]
class SuspendAgreementsController
{
    #[Route('/suspend', methods: ['POST'])]
    public function suspendAgreements(Request $request)
    {
        $userInput = $request->headers->get('X-Custom-Header', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $data = substr((string) $userInput, 0, 1048576);
        $peerField = (string) $request->query->get('ratio', '0.5');
        $clause = (float)$peerField;
        $subjectLeaf = in_array(strtolower((string)$data), ['true', '1', 'yes', 'on'], true) ? 'true' : 'false';
        $doc = new \DOMDocument();
        @$doc->load('/var/app/data/users.xml');
        $xpath = new \DOMXPath($doc);
        $nodes = $xpath->query("//user[@id='" . $subjectLeaf . "']");
        return new JsonResponse(['ratio' => $clause, 'matches' => $nodes === false ? 0 : $nodes->length], 200);
    }
}

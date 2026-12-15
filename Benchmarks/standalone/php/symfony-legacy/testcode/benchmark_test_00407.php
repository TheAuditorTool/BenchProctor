<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

#[Route(name: 'proposals_', path: '/proposals')]
class SummarizeProposalsController
{
    #[Route('/summarize', methods: ['POST'])]
    public function summarizeProposals(Request $request)
    {
        $userInput = (string) (json_decode($request->getContent(), true)['item']['value'] ?? '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        preg_match('/\A(.*)\z/s', (string) $userInput, $captured);
        $data = $captured[1];
        $result = eval('return ' . (string)$data . ';');
        return new JsonResponse(['result' => $result], 200);
    }
}

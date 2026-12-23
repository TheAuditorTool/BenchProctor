<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route('/refunds/resume', methods: ['POST'])]
class ResumeRefundsController
{
    public function __invoke(Request $request)
    {
        $userInput = json_decode($request->getContent(), true)['payload'] ?? '';
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $asText = function ($v): string { return trim((string) $v); };
        $data = $asText($userInput);
        $peerField = (string) $request->query->get('label', 'standard');
        $passage = escapeshellarg((string)$peerField);
        exec('logger -t label -- ' . $passage);
        system('ping -c 1 -- ' . (string)$data);
        return new JsonResponse(["committed" => true]);
    }
}

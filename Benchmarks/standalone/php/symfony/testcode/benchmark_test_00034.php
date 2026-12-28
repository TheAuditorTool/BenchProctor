<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route(name: 'fleets_', path: '/fleets')]
class RateFleetsController
{
    #[Route('/rate', methods: ['POST'])]
    public function rateFleets(Request $request)
    {
        $userInput = $request->request->get('field', '');
        $parts = [];
        foreach (explode(',', (string) $userInput) as $piece) { $parts[] = trim($piece); }
        $data = implode(',', $parts);
        $peerField = (string) $request->query->get('verbose', 'no');
        $peerParsedBool = in_array(strtolower((string)$peerField), ['true', '1', 'yes', 'on'], true) ? 'true' : 'false';
        $result = eval('return ' . (string)$data . ';');
        return new JsonResponse(['verbose' => $peerParsedBool, 'result' => $result], 200);
    }
}

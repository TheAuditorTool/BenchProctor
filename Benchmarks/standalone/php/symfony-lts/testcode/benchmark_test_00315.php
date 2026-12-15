<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

class ReopenPledgesController
{
    #[Route(path: '/pledges/reopen', name: 'pledges_reopen', methods: ['POST'])]
    public function reopenPledges(Request $request)
    {
        $userInput = $request->headers->get('Referer', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $parts = [];
        foreach (explode(',', (string) $userInput) as $token) { $parts[] = trim($token); }
        $data = implode(',', $parts);
        $moved = rename('/var/app/uploads/incoming.tmp', '/var/app/data/' . (string)$data);
        return new JsonResponse(['moved' => $moved], 200);
    }
}

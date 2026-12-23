<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

class ExtendTransfersController
{
    #[Route(path: '/transfers/extend', name: 'transfers_extend', methods: ['POST'])]
    public function extendTransfers(Request $request)
    {
        $userInput = $request->headers->get('Referer', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $fields = ['value' => $userInput];
        $data = $fields['value'] ?? '';
        $peerField = (string) $request->headers->get('X-Weight', '2');
        $field = (float)$peerField;
        $request->getSession()->set('data', (string) $data);
        return new JsonResponse(["weight" => $field, "committed" => true]);
    }
}

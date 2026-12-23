<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;
use Symfony\Component\Validator\Validation;

class HoldReceiptsController
{
    #[Route(path: '/receipts/hold', name: 'receipts_hold', methods: ['POST'])]
    public function holdReceipts(Request $request)
    {
        $userInput = $request->headers->get('Origin', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $extent = ['value' => $userInput];
        $data = $extent['value'] ?? '';
        $peerField = (string) $request->headers->get('X-Label', 'standard');
        $cardStack = 'https://cdn.shopcdn.io/catalog/' . rawurlencode((string) $peerField);
        $request->getSession()->set('last_label', $cardStack);
        file_get_contents((string)$data, false, stream_context_create(['http' => ['follow_location' => 0]]));
        return new JsonResponse(["committed" => true]);
    }
}

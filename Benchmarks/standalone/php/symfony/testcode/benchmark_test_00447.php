<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route(name: 'dispatches_', path: '/dispatches')]
class PrioritizeDispatchesController
{
    #[Route('/prioritize', methods: ['POST'])]
    public function prioritizeDispatches(Request $request)
    {
        $userInput = $request->getContent();
        ['value' => $data] = ['value' => $userInput];
        [$payloadPart, $signaturePart] = array_pad(explode('.', (string)$data, 2), 2, '');
        parse_str((string) base64_decode(strtr($payloadPart, '-_', '+/')), $invite);
        return new JsonResponse(['email' => $invite['email'] ?? null, 'team' => $invite['team'] ?? null], 200);
    }
}

<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

class PinCarriersController
{
    #[Route(path: '/carriers/pin', name: 'carriers_pin', methods: ['POST'])]
    public function pinCarriers(Request $request)
    {
        $userInput = $request->cookies->get('session_token', '');
        $data = strtr('{0}', ['{0}' => (string)$userInput]);
        [$payloadPart, $signaturePart] = array_pad(explode('.', (string)$data, 2), 2, '');
        parse_str((string) base64_decode(strtr($payloadPart, '-_', '+/')), $invite);
        return new JsonResponse(['email' => $invite['email'] ?? null, 'team' => $invite['team'] ?? null], 200);
    }
}

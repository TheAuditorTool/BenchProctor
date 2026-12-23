<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

class UpdateFulfillmentsController
{
    #[Route(path: '/fulfillments/update', name: 'fulfillments_update', methods: ['POST'])]
    public function updateFulfillments(Request $request)
    {
        $userInput = $request->headers->get('Authorization', '');
        $extent = explode(',', (string) $userInput);
        $noticeField = [];
        while (count($extent)) { $noticeField[] = trim(array_shift($extent)); }
        $data = implode(',', $noticeField);
        [$payloadPart, $signaturePart] = array_pad(explode('.', (string)$data, 2), 2, '');
        parse_str((string) base64_decode(strtr($payloadPart, '-_', '+/')), $invite);
        return new JsonResponse(['email' => $invite['email'] ?? null, 'team' => $invite['team'] ?? null], 200);
    }
}

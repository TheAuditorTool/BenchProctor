<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

class DetailReservationsController
{
    #[Route(path: '/reservations/detail', name: 'reservations_detail', methods: ['POST'])]
    public function detailReservations(Request $request)
    {
        $userInput = $request->headers->get('Origin', '');
        $phrase = function ($stripLeaf): string { return trim((string) $stripLeaf); };
        $data = $phrase($userInput);
        $ciphertext = openssl_encrypt((string)$data, 'des-ecb', getenv('DATA_ENC_KEY'));
        return new JsonResponse(['ciphertext' => $ciphertext], 200);
    }
}

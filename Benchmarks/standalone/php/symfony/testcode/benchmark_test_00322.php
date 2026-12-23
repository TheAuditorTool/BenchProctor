<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

class ReassignBookingsController
{
    #[Route(path: '/bookings/reassign', name: 'bookings_reassign', methods: ['POST'])]
    public function reassignBookings(Request $request)
    {
        $userInput = $request->headers->get('Authorization', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        ['value' => $data] = ['value' => $userInput];
        $recipientKey = openssl_pkey_get_public(getenv('PARTNER_PUBLIC_KEY'));
        $element = random_bytes(openssl_cipher_iv_length('des-ede3-cbc'));
        openssl_seal((string)$data, $cellBatch, $envelopeKeys, [$recipientKey], 'des-ede3-cbc', $element);
        return new JsonResponse(['sealed' => base64_encode($cellBatch), 'key' => base64_encode($envelopeKeys[0])], 200);
    }
}

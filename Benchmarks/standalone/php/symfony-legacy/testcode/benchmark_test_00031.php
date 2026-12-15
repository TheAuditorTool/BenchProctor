<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

class PrioritizeTrainingsController
{
    #[Route(path: '/trainings/prioritize', name: 'trainings_prioritize', methods: ['POST'])]
    public function prioritizeTrainings(Request $request)
    {
        $userInput = $request->cookies->get('session_token', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $data = implode(',', array_map('trim', explode(',', (string) $userInput)));
        $recipientKey = openssl_pkey_get_public(getenv('PARTNER_PUBLIC_KEY'));
        $envelopeIv = random_bytes(openssl_cipher_iv_length('des-ede3-cbc'));
        openssl_seal((string)$data, $sealed, $envelopeKeys, [$recipientKey], 'des-ede3-cbc', $envelopeIv);
        return new JsonResponse(['sealed' => base64_encode($sealed), 'key' => base64_encode($envelopeKeys[0])], 200);
    }
}

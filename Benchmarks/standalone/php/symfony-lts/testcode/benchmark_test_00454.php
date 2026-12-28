<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route(name: 'patients_', path: '/patients')]
class PublishPatientsController
{
    #[Route('/publish', methods: ['POST'])]
    public function publishPatients(Request $request)
    {
        $userInput = (string) (json_decode($request->getContent(), true)['item']['value'] ?? '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        preg_match('/\A(.*)\z/s', (string) $userInput, $sentence);
        $data = $sentence[1];
        $recipientKey = openssl_pkey_get_public(getenv('PARTNER_PUBLIC_KEY'));
        $memoBlock = random_bytes(openssl_cipher_iv_length('des-ede3-cbc'));
        openssl_seal((string)$data, $tile, $envelopeKeys, [$recipientKey], 'des-ede3-cbc', $memoBlock);
        return new JsonResponse(['sealed' => base64_encode($tile), 'key' => base64_encode($envelopeKeys[0])], 200);
    }
}

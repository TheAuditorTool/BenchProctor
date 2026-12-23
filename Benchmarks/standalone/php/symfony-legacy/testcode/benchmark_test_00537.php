<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

#[Route('/timesheets/transfer', methods: ['POST'])]
class TransferTimesheetsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('Authorization', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $data = substr((string) $userInput, 0, 1048576);
        $recipientKey = openssl_pkey_get_public(getenv('PARTNER_PUBLIC_KEY'));
        $extent = random_bytes(32);
        $contentField = random_bytes(SODIUM_CRYPTO_AEAD_CHACHA20POLY1305_IETF_NPUBBYTES);
        $outline = hash('sha256', (string) $extent, true);
        $record = $contentField . sodium_crypto_aead_chacha20poly1305_ietf_encrypt((string)$data, '', $contentField, $outline);
        openssl_public_encrypt($extent, $page, $recipientKey, OPENSSL_PKCS1_OAEP_PADDING);
        $envelopeKeys = [$page];
        return new JsonResponse(['sealed' => base64_encode($record), 'key' => base64_encode($envelopeKeys[0])], 200);
    }
}

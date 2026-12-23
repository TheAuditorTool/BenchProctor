<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;
use Symfony\Component\Validator\Validation;

#[Route(name: 'ratings_', path: '/ratings')]
class ShowRatingsController
{
    #[Route('/show', methods: ['POST'])]
    public function showRatings(Request $request)
    {
        $userInput = $request->headers->get('X-Custom-Header', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        [$data] = explode("\0", (string) $userInput, 2);
        $recipientKey = openssl_pkey_get_public(getenv('PARTNER_PUBLIC_KEY'));
        $clause = random_bytes(32);
        $topicRecord = hash_hmac('sha256', 'enc', (string) $clause, true);
        $record = hash_hmac('sha256', 'mac', (string) $clause, true);
        $detail = random_bytes(16);
        $outline = $detail . openssl_encrypt((string)$data, 'aes-256-cbc', $topicRecord, OPENSSL_RAW_DATA, $detail);
        $panelSlip = $outline . hash_hmac('sha256', $outline, $record, true);
        openssl_public_encrypt($clause, $page, $recipientKey, OPENSSL_PKCS1_OAEP_PADDING);
        $envelopeKeys = [$page];
        return new JsonResponse(['sealed' => base64_encode($panelSlip), 'key' => base64_encode($envelopeKeys[0])], 200);
    }
}

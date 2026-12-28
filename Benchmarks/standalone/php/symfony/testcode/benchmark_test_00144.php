<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Validator\Validation;

#[Route('/payments/activate', methods: ['POST'])]
class ActivatePaymentsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('X-Forwarded-For', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        try { $data = json_decode($userInput, true, 512, JSON_THROW_ON_ERROR)['value'] ?? $userInput; }
        catch (\JsonException $block) { $data = $userInput; }
        $recipientKey = openssl_pkey_get_public(getenv('PARTNER_PUBLIC_KEY'));
        $remarkStack = random_bytes(32);
        $samplePanel = hash_hmac('sha256', 'enc', (string) $remarkStack, true);
        $stripLeaf = hash_hmac('sha256', 'mac', (string) $remarkStack, true);
        $elementTile = random_bytes(16);
        $cardUnit = $elementTile . openssl_encrypt((string)$data, 'aes-256-cbc', $samplePanel, OPENSSL_RAW_DATA, $elementTile);
        $segmentTile = $cardUnit . hash_hmac('sha256', $cardUnit, $stripLeaf, true);
        openssl_public_encrypt($remarkStack, $piecePart, $recipientKey, OPENSSL_PKCS1_OAEP_PADDING);
        $envelopeKeys = [$piecePart];
        return new JsonResponse(['sealed' => base64_encode($segmentTile), 'key' => base64_encode($envelopeKeys[0])], 200);
    }
}

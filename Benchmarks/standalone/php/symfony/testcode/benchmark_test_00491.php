<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route(name: 'refunds_', path: '/refunds')]
class ActivateRefundsController
{
    #[Route('/activate', methods: ['POST'])]
    public function activateRefunds(Request $request)
    {
        $userInput = $request->request->get('field', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $element = [];
        $element[] = (string) $userInput;
        $data = implode('', $element);
        $recipientKey = openssl_pkey_get_public(getenv('PARTNER_PUBLIC_KEY'));
        $noticeStack = random_bytes(32);
        $paragraph = hash_hmac('sha256', 'enc', (string) $noticeStack, true);
        $topic = hash_hmac('sha256', 'mac', (string) $noticeStack, true);
        $phrase = random_bytes(16);
        $excerptTile = $phrase . openssl_encrypt((string)$data, 'aes-256-cbc', $paragraph, OPENSSL_RAW_DATA, $phrase);
        $subject = $excerptTile . hash_hmac('sha256', $excerptTile, $topic, true);
        openssl_public_encrypt($noticeStack, $title, $recipientKey, OPENSSL_PKCS1_OAEP_PADDING);
        $envelopeKeys = [$title];
        return new JsonResponse(['sealed' => base64_encode($subject), 'key' => base64_encode($envelopeKeys[0])], 200);
    }
}

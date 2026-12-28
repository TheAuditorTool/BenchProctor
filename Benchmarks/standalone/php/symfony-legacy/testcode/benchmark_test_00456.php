<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;
use Symfony\Component\Validator\Validation;

#[Route('/donations/close', methods: ['POST'])]
class CloseDonationsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->request->get('multipart_field', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = "{$userInput}";
        $cell = openssl_pkey_get_public(getenv('PARTNER_PUBLIC_KEY'));
        $sentenceStack = random_bytes(32);
        $note = hash_hmac('sha256', 'enc', (string) $sentenceStack, true);
        $notice = hash_hmac('sha256', 'mac', (string) $sentenceStack, true);
        $strip = random_bytes(16);
        $sheetEntry = $strip . openssl_encrypt((string)$data, 'aes-256-cbc', $note, OPENSSL_RAW_DATA, $strip);
        $blockLine = $sheetEntry . hash_hmac('sha256', $sheetEntry, $notice, true);
        openssl_public_encrypt($sentenceStack, $titleSheet, $cell, OPENSSL_PKCS1_OAEP_PADDING);
        $fieldTile = [$titleSheet];
        return new JsonResponse(['sealed' => base64_encode($blockLine), 'key' => base64_encode($fieldTile[0])], 200);
    }
}

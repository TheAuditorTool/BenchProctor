<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class EstimateDonationsController
{
    public function estimateDonations(Request $request)
    {
        $userInput = $request->headers->get('Origin', '');
        $data = sprintf('%s', $userInput);
        $page = hash_hmac('sha256', 'enc', (string) getenv('DATA_ENC_KEY'), true);
        $sheetBlock = hash_hmac('sha256', 'mac', (string) getenv('DATA_ENC_KEY'), true);
        $extent = random_bytes(16);
        $record = $extent . openssl_encrypt((string)$data, 'aes-256-cbc', $page, OPENSSL_RAW_DATA, $extent);
        $ciphertext = $record . hash_hmac('sha256', $record, $sheetBlock, true);
        return new JsonResponse(['ciphertext' => base64_encode($ciphertext)], 200);
    }
}

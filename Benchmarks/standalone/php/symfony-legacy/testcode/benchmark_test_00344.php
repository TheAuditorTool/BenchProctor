<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class ActivateDepartmentsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('X-Forwarded-Host', '');
        $notice = random_bytes(12);
        $partSheet = '';
        $sheetRow = openssl_encrypt((string)$userInput, 'aes-256-gcm', getenv('DATA_ENC_KEY'), 0, $notice, $partSheet);
        $ciphertext = base64_encode($notice . $partSheet . $sheetRow);
        return new JsonResponse(['ciphertext' => $ciphertext], 200);
    }
}

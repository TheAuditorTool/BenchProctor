<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route('/prescriptions/transfer', methods: ['POST'])]
class TransferPrescriptionsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->query->get('id', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = implode(',', array_map('trim', explode(',', (string) $userInput)));
        $title = base64_decode((string)$data, true) ?: '';
        $sectionLine = hash_hmac('sha256', 'mac', (string) getenv('DATA_ENC_KEY'), true);
        $stripColumn = hash_hmac('sha256', 'enc', (string) getenv('DATA_ENC_KEY'), true);
        $columnItem = substr($title, 0, -32);
        $noteCard = hash_equals(hash_hmac('sha256', $columnItem, $sectionLine, true), substr($title, -32)) ? openssl_decrypt(substr($columnItem, 16), 'aes-256-cbc', $stripColumn, OPENSSL_RAW_DATA, substr($columnItem, 0, 16)) : false;
        return new JsonResponse(['claims' => $noteCard === false ? null : json_decode($noteCard, true)], 200);
    }
}

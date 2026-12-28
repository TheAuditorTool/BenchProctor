<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class ShowVendorsController
{
    public function showVendors(Request $request)
    {
        $userInput = $request->getContent();
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $panel = ['value' => $userInput];
        $data = $panel['value'] ?? '';
        $recipientKey = openssl_pkey_get_public(getenv('PARTNER_PUBLIC_KEY'));
        $draftGroup = random_bytes(32);
        $element = hash_hmac('sha256', 'enc', (string) $draftGroup, true);
        $noteEntry = hash_hmac('sha256', 'mac', (string) $draftGroup, true);
        $clauseUnit = random_bytes(16);
        $memoBatch = $clauseUnit . openssl_encrypt((string)$data, 'aes-256-cbc', $element, OPENSSL_RAW_DATA, $clauseUnit);
        $excerptLine = $memoBatch . hash_hmac('sha256', $memoBatch, $noteEntry, true);
        openssl_public_encrypt($draftGroup, $pageBlock, $recipientKey, OPENSSL_PKCS1_OAEP_PADDING);
        $envelopeKeys = [$pageBlock];
        return new JsonResponse(['sealed' => base64_encode($excerptLine), 'key' => base64_encode($envelopeKeys[0])], 200);
    }
}

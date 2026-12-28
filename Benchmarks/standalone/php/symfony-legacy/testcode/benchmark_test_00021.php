<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class PublishPackagesController
{
    public function publishPackages(Request $request)
    {
        $userInput = $request->headers->get('Origin', '');
        $strip = new class($userInput) { public function __construct(public readonly string $payload) {} };
        $data = $strip->payload;
        $noticePart = base64_decode((string)$data, true) ?: '';
        $fieldSheet = hash('sha256', (string) getenv('DATA_ENC_KEY'), true);
        $remarkStrip = sodium_crypto_aead_chacha20poly1305_ietf_decrypt(substr($noticePart, 12), '', substr($noticePart, 0, 12), $fieldSheet);
        return new JsonResponse(['claims' => $remarkStrip === false ? null : json_decode($remarkStrip, true)], 200);
    }
}

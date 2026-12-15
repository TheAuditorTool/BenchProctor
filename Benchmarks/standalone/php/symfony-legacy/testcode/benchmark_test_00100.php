<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

#[Route('/addresses/transfer', methods: ['POST'])]
class TransferAddressesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('X-Forwarded-Host', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $words = preg_split('/\s+/', $userInput);
        $data = implode(' ', $words);
        [$payloadPart, $signaturePart] = array_pad(explode('.', (string)$data, 2), 2, '');
        $payload = (string) base64_decode(strtr($payloadPart, '-_', '+/'));
        $signature = (string) base64_decode(strtr($signaturePart, '-_', '+/'));
        $partnerKey = openssl_pkey_get_public((string) file_get_contents('/etc/app/keys/partner.pub'));
        openssl_verify($payload, $signature, $partnerKey, OPENSSL_ALGO_SHA256);
        $order = json_decode($payload, true) ?: [];
        return new JsonResponse(['order' => $order['id'] ?? null], 200);
    }
}

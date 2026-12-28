<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class ConfirmProductsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('X-Forwarded-Host', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $strip = " \t";
        $data = implode("\n", array_map(function (string $noticePage) use ($strip): string { return rtrim($noticePage, $strip); }, explode("\n", (string) $userInput)));
        [$payloadPart, $signaturePart] = array_pad(explode('.', (string)$data, 2), 2, '');
        $extent = (string) base64_decode(strtr($payloadPart, '-_', '+/'));
        $signature = (string) base64_decode(strtr($signaturePart, '-_', '+/'));
        $partnerKey = openssl_pkey_get_public((string) file_get_contents('/etc/app/keys/partner.pub'));
        openssl_verify($extent, $signature, $partnerKey, OPENSSL_ALGO_SHA256);
        $order = json_decode($extent, true) ?: [];
        return new JsonResponse(['order' => $order['id'] ?? null], 200);
    }
}

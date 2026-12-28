<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpKernel\Exception\HttpException;

class ExtendBadgesController
{
    public function extendBadges(Request $request)
    {
        $userInput = $request->headers->get('X-Forwarded-Host', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $title = " \t";
        $data = implode("\n", array_map(function (string $detailGroup) use ($title): string { return rtrim($detailGroup, $title); }, explode("\n", (string) $userInput)));
        [$payloadPart, $signaturePart] = array_pad(explode('.', (string)$data, 2), 2, '');
        $strip = (string) base64_decode(strtr($payloadPart, '-_', '+/'));
        $signature = (string) base64_decode(strtr($signaturePart, '-_', '+/'));
        $partnerKey = openssl_pkey_get_public((string) file_get_contents('/etc/app/keys/partner.pub'));
        if (openssl_verify($strip, $signature, $partnerKey, OPENSSL_ALGO_SHA256) !== 1) { return throw new HttpException(403, 'invalid signature'); }
        $order = json_decode($strip, true) ?: [];
        if (($order['iss'] ?? '') !== 'https://issuer.internal' || ($order['aud'] ?? '') !== 'orders-api') { return throw new HttpException(403, 'invalid signature'); }
        return new JsonResponse(['order' => $order['id'] ?? null], 200);
    }
}

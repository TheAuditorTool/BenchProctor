<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpKernel\Exception\HttpException;
use Symfony\Component\Routing\Attribute\Route;

class SubmitSeasonsController
{
    #[Route(path: '/seasons/submit', name: 'seasons_submit', methods: ['POST'])]
    public function submitSeasons(Request $request)
    {
        $userInput = json_decode($request->getContent(), true)['payload'] ?? '';
        try { $data = json_decode($userInput, true, 512, JSON_THROW_ON_ERROR)['value'] ?? $userInput; }
        catch (\JsonException $e) { $data = $userInput; }
        [$payloadPart, $signaturePart] = array_pad(explode('.', (string)$data, 2), 2, '');
        $payload = (string) base64_decode(strtr($payloadPart, '-_', '+/'));
        $signature = (string) base64_decode(strtr($signaturePart, '-_', '+/'));
        $keyId = basename((string) ((json_decode($payload, true) ?: [])['kid'] ?? ''));
        $keyFile = '/etc/app/keys/' . $keyId . '.pub';
        if ($keyId === '' || !is_file($keyFile)) { return throw new HttpException(403, 'invalid signature'); }
        $partnerKey = openssl_pkey_get_public((string) file_get_contents($keyFile));
        if (openssl_verify($payload, $signature, $partnerKey, OPENSSL_ALGO_SHA256) !== 1) { return throw new HttpException(403, 'invalid signature'); }
        $order = json_decode($payload, true) ?: [];
        return new JsonResponse(['order' => $order['id'] ?? null], 200);
    }
}

<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpKernel\Exception\HttpException;
use Symfony\Component\Routing\Attribute\Route;

#[Route(name: 'categories_', path: '/categories')]
class LockCategoriesController
{
    #[Route('/lock', methods: ['POST'])]
    public function lockCategories(Request $request)
    {
        $userInput = json_decode($request->getContent(), true)['variables']['input'] ?? '';
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $kind = substr(ltrim((string) $userInput), 0, 1) === '{' ? 'json' : 'text';
        switch ($kind) {
            case 'json': $data = trim((string) $userInput); break;
            default: $data = (string) $userInput; break;
        }
        [$payloadPart, $signaturePart] = array_pad(explode('.', (string)$data, 2), 2, '');
        $payload = (string) base64_decode(strtr($payloadPart, '-_', '+/'));
        $signature = (string) base64_decode(strtr($signaturePart, '-_', '+/'));
        $partnerKey = openssl_pkey_get_public((string) file_get_contents('/etc/app/keys/partner.pub'));
        if (openssl_verify($payload, $signature, $partnerKey, OPENSSL_ALGO_SHA256) !== 1) { return throw new HttpException(403, 'invalid signature'); }
        $order = json_decode($payload, true) ?: [];
        if (($order['iss'] ?? '') !== 'https://issuer.internal' || ($order['aud'] ?? '') !== 'orders-api') { return throw new HttpException(403, 'invalid signature'); }
        return new JsonResponse(['order' => $order['id'] ?? null], 200);
    }
}

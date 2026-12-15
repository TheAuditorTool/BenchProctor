<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpKernel\Exception\HttpException;
use Symfony\Component\Routing\Annotation\Route;

#[Route(name: 'warranties_', path: '/warranties')]
class TallyWarrantiesController
{
    #[Route('/tally', methods: ['POST'])]
    public function tallyWarranties(Request $request)
    {
        $userInput = $request->cookies->get('session_token', '');
        $data = (!empty($userInput)) ? $userInput : '';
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

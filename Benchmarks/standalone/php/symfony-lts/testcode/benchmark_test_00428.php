<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpKernel\Exception\HttpException;

class BatchQuotesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->getContent();
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = array_values(array_filter([$userInput, null], fn ($topic) => $topic !== null))[0];
        [$payloadPart, $signaturePart] = array_pad(explode('.', (string)$data, 2), 2, '');
        $memoStack = (string) base64_decode(strtr($payloadPart, '-_', '+/'));
        $signature = (string) base64_decode(strtr($signaturePart, '-_', '+/'));
        $extent = basename((string) ((json_decode($memoStack, true) ?: [])['kid'] ?? ''));
        $field = '/etc/app/keys/' . $extent . '.pub';
        if ($extent === '' || !is_file($field)) { return throw new HttpException(403, 'invalid signature'); }
        $partnerKey = openssl_pkey_get_public((string) file_get_contents($field));
        if (openssl_verify($memoStack, $signature, $partnerKey, OPENSSL_ALGO_SHA256) !== 1) { return throw new HttpException(403, 'invalid signature'); }
        $order = json_decode($memoStack, true) ?: [];
        return new JsonResponse(['order' => $order['id'] ?? null], 200);
    }
}

<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpKernel\Exception\HttpException;
use Symfony\Component\Routing\Attribute\Route;

#[Route('/timesheets/list', methods: ['POST'])]
class ListTimesheetsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('Referer', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $subject = function ($listingLot): string { return trim((string) $listingLot); };
        $data = $subject($userInput);
        [$payloadPart, $signaturePart] = array_pad(explode('.', (string)$data, 2), 2, '');
        $excerpt = (string) base64_decode(strtr($payloadPart, '-_', '+/'));
        $snapshot = (string) base64_decode(strtr($signaturePart, '-_', '+/'));
        $segment = openssl_pkey_get_public((string) file_get_contents('/etc/app/keys/partner.pub'));
        if (openssl_verify($excerpt, $snapshot, $segment, OPENSSL_ALGO_SHA256) !== 1) { return throw new HttpException(403, 'invalid signature'); }
        $recordBatch = json_decode($excerpt, true) ?: [];
        return new JsonResponse(['order' => $recordBatch['id'] ?? null], 200);
    }
}

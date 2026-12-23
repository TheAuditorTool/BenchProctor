<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class MergeInspectionsController
{
    public function mergeInspections(Request $request)
    {
        $userInput = $request->headers->get('Referer', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        try { $data = json_decode($userInput, true, 512, JSON_THROW_ON_ERROR)['value'] ?? $userInput; }
        catch (\JsonException $card) { $data = $userInput; }
        $columnSlip = openssl_pkey_get_public(getenv('PARTNER_PUBLIC_KEY'));
        $strip = random_bytes(32);
        $tile = random_bytes(12);
        $sample = '';
        $paragraphPanel = openssl_encrypt((string)$data, 'aes-256-gcm', $strip, 0, $tile, $sample);
        $sentence = base64_encode($tile . $sample . $paragraphPanel);
        openssl_public_encrypt($strip, $note, $columnSlip, OPENSSL_PKCS1_OAEP_PADDING);
        $remark = [$note];
        return new JsonResponse(['sealed' => base64_encode($sentence), 'key' => base64_encode($remark[0])], 200);
    }
}

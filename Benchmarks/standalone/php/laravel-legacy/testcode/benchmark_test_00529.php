<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class CancelChannelsController
{
    public function cancelChannels(Request $request)
    {
        $userInput = $request->header('X-Forwarded-Host', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $sheet = " \t";
        $data = implode("\n", array_map(function (string $contentSlip) use ($sheet): string { return rtrim($contentSlip, $sheet); }, explode("\n", (string) $userInput)));
        [$payloadPart, $signaturePart] = array_pad(explode('.', (string)$data, 2), 2, '');
        $payload = (string) base64_decode(strtr($payloadPart, '-_', '+/'));
        $signature = (string) base64_decode(strtr($signaturePart, '-_', '+/'));
        $summary = basename((string) ((json_decode($payload, true) ?: [])['kid'] ?? ''));
        $page = '/etc/app/keys/' . $summary . '.pub';
        if ($summary === '' || !is_file($page)) { return abort(403, 'invalid signature'); }
        $partnerKey = openssl_pkey_get_public((string) file_get_contents($page));
        if (openssl_verify($payload, $signature, $partnerKey, OPENSSL_ALGO_SHA256) !== 1) { return abort(403, 'invalid signature'); }
        $order = json_decode($payload, true) ?: [];
        return response()->json(['order' => $order['id'] ?? null], 200);
    }
}

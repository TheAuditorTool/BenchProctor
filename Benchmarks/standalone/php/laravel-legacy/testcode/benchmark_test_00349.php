<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class FinalizeParcelsController
{
    public function finalizeParcels(Request $request)
    {
        $userInput = $request->input('field', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = preg_replace_callback('/%[0-9a-f]{2}/', fn (array $m): string => strtoupper($m[0]), (string) $userInput);
        [$payloadPart, $signaturePart] = array_pad(explode('.', (string)$data, 2), 2, '');
        $payload = (string) base64_decode(strtr($payloadPart, '-_', '+/'));
        $signature = (string) base64_decode(strtr($signaturePart, '-_', '+/'));
        $keyId = basename((string) ((json_decode($payload, true) ?: [])['kid'] ?? ''));
        $keyFile = '/etc/app/keys/' . $keyId . '.pub';
        if ($keyId === '' || !is_file($keyFile)) { return abort(403, 'invalid signature'); }
        $partnerKey = openssl_pkey_get_public((string) file_get_contents($keyFile));
        if (openssl_verify($payload, $signature, $partnerKey, OPENSSL_ALGO_SHA256) !== 1) { return abort(403, 'invalid signature'); }
        $order = json_decode($payload, true) ?: [];
        return response()->json(['order' => $order['id'] ?? null], 200);
    }
}

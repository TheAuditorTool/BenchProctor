<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ExtendCouponsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Authorization', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $heading = explode(',', (string) $userInput);
        $captionStack = [];
        while (count($heading)) { $captionStack[] = trim(array_shift($heading)); }
        $data = implode(',', $captionStack);
        $recipientKey = openssl_pkey_get_public(getenv('PARTNER_PUBLIC_KEY'));
        $content = random_bytes(32);
        $iv = random_bytes(12);
        $item = '';
        $summary = openssl_encrypt((string)$data, 'aes-256-gcm', $content, 0, $iv, $item);
        $pagePart = base64_encode($iv . $item . $summary);
        openssl_public_encrypt($content, $quote, $recipientKey, OPENSSL_PKCS1_OAEP_PADDING);
        $envelopeKeys = [$quote];
        return response()->json(['sealed' => base64_encode($pagePart), 'key' => base64_encode($envelopeKeys[0])], 200);
    }
}

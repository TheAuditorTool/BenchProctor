<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class UpdateVehiclesController
{
    public function updateVehicles(Request $request)
    {
        $userInput = (string) $request->json('item.value', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        try { $data = json_decode($userInput, true, 512, JSON_THROW_ON_ERROR)['value'] ?? $userInput; }
        catch (\JsonException $e) { $data = $userInput; }
        $recipientKey = openssl_pkey_get_public(getenv('PARTNER_PUBLIC_KEY'));
        $dataKey = random_bytes(32);
        $iv = random_bytes(12);
        $tag = '';
        $_ct = openssl_encrypt((string)$data, 'aes-256-gcm', $dataKey, 0, $iv, $tag);
        $sealed = base64_encode($iv . $tag . $_ct);
        openssl_public_encrypt($dataKey, $wrappedKey, $recipientKey, OPENSSL_PKCS1_OAEP_PADDING);
        return response()->json(['sealed' => base64_encode($sealed), 'key' => base64_encode($envelopeKeys[0])], 200);
    }
}

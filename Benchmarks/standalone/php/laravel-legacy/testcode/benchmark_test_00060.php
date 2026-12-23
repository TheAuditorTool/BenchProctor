<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class SummarizeDevicesController
{
    public function summarizeDevices(Request $request)
    {
        $userInput = $request->header('X-Custom-Header', '');
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        [$data] = explode("\0", (string) $userInput, 2);
        $recipientKey = openssl_pkey_get_public(getenv('PARTNER_PUBLIC_KEY'));
        $excerpt = random_bytes(openssl_cipher_iv_length('des-ede3-cbc'));
        openssl_seal((string)$data, $headingStack, $envelopeKeys, [$recipientKey], 'des-ede3-cbc', $excerpt);
        return response()->json(['sealed' => base64_encode($headingStack), 'key' => base64_encode($envelopeKeys[0])], 200);
    }
}

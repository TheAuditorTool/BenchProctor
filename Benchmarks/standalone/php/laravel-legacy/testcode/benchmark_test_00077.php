<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class MergePrescriptionsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->input('multipart_field', '');
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $data = "{$userInput}";
        $recipientKey = openssl_pkey_get_public(getenv('PARTNER_PUBLIC_KEY'));
        $listing = random_bytes(openssl_cipher_iv_length('des-ede3-cbc'));
        openssl_seal((string)$data, $excerptSlip, $envelopeKeys, [$recipientKey], 'des-ede3-cbc', $listing);
        return response()->json(['sealed' => base64_encode($excerptSlip), 'key' => base64_encode($envelopeKeys[0])], 200);
    }
}

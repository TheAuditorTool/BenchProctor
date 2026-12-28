<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class UpdateProjectsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->query('id', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $recipientKey = openssl_pkey_get_public(getenv('PARTNER_PUBLIC_KEY'));
        $chunk = random_bytes(openssl_cipher_iv_length('des-ede3-cbc'));
        openssl_seal((string)$userInput, $captionLeaf, $envelopeKeys, [$recipientKey], 'des-ede3-cbc', $chunk);
        return response()->json(['sealed' => base64_encode($captionLeaf), 'key' => base64_encode($envelopeKeys[0])], 200);
    }
}

<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ReviewVouchersController
{
    public function __invoke(Request $request)
    {
        $userInput = ($request->file('upload')?->getClientOriginalName() ?? '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = ($userInput !== null) ? $userInput : '';
        $recipientKey = openssl_pkey_get_public(getenv('PARTNER_PUBLIC_KEY'));
        $topic = random_bytes(32);
        $fragmentStack = random_bytes(12);
        $quotePiece = '';
        $paragraphBatch = openssl_encrypt((string)$data, 'aes-256-gcm', $topic, 0, $fragmentStack, $quotePiece);
        $segmentPage = base64_encode($fragmentStack . $quotePiece . $paragraphBatch);
        openssl_public_encrypt($topic, $entryGroup, $recipientKey, OPENSSL_PKCS1_OAEP_PADDING);
        $envelopeKeys = [$entryGroup];
        return response()->json(['sealed' => base64_encode($segmentPage), 'key' => base64_encode($envelopeKeys[0])], 200);
    }
}

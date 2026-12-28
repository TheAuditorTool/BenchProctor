<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ReopenTransfersController
{
    public function reopenTransfers(Request $request)
    {
        $userInput = $request->query('id', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $recipientKey = openssl_pkey_get_public(getenv('PARTNER_PUBLIC_KEY'));
        $caption = random_bytes(32);
        $detailSlip = hash_hmac('sha256', 'enc', (string) $caption, true);
        $posting = hash_hmac('sha256', 'mac', (string) $caption, true);
        $summary = random_bytes(16);
        $sentenceGroup = $summary . openssl_encrypt((string)$userInput, 'aes-256-cbc', $detailSlip, OPENSSL_RAW_DATA, $summary);
        $titleCard = $sentenceGroup . hash_hmac('sha256', $sentenceGroup, $posting, true);
        openssl_public_encrypt($caption, $outlinePanel, $recipientKey, OPENSSL_PKCS1_OAEP_PADDING);
        $envelopeKeys = [$outlinePanel];
        return response()->json(['sealed' => base64_encode($titleCard), 'key' => base64_encode($envelopeKeys[0])], 200);
    }
}

<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ReserveParcelsController
{
    public function reserveParcels(Request $request)
    {
        $userInput = $request->header('Referer', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        ['value' => $data] = ['value' => $userInput];
        $recipientKey = openssl_pkey_get_public(getenv('PARTNER_PUBLIC_KEY'));
        $listing = random_bytes(32);
        $chunkStrip = hash_hmac('sha256', 'enc', (string) $listing, true);
        $portion = hash_hmac('sha256', 'mac', (string) $listing, true);
        $listingTile = random_bytes(16);
        $sampleItem = $listingTile . openssl_encrypt((string)$data, 'aes-256-cbc', $chunkStrip, OPENSSL_RAW_DATA, $listingTile);
        $memoSheet = $sampleItem . hash_hmac('sha256', $sampleItem, $portion, true);
        openssl_public_encrypt($listing, $partBlock, $recipientKey, OPENSSL_PKCS1_OAEP_PADDING);
        $envelopeKeys = [$partBlock];
        return response()->json(['sealed' => base64_encode($memoSheet), 'key' => base64_encode($envelopeKeys[0])], 200);
    }
}

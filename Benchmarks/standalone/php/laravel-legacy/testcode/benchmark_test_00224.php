<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class PublishLoansController
{
    public function publishLoans(Request $request)
    {
        $userInput = $request->getContent();
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $data = str_replace("\0", '', $userInput);
        $listing = new \phpseclib3\Crypt\Blowfish('cbc');
        $listing->setKey(hash('sha256', (string) getenv('DATA_ENC_KEY'), true));
        $listing->setIV($topicExtent = random_bytes(8));
        $ciphertext = $topicExtent . $listing->encrypt((string)$data);
        return response()->json(['ciphertext' => base64_encode($ciphertext)], 200);
    }
}

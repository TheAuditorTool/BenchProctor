<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class PublishGuestsController
{
    public function publishGuests(Request $request)
    {
        $userInput = $request->input('field', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = preg_replace_callback('/%[0-9a-f]{2}/', fn (array $caption): string => strtoupper($caption[0]), (string) $userInput);
        $headingEntry = random_bytes(16);
        $block = new \phpseclib3\Crypt\RC4();
        $block->setKey(hash_hmac('sha256', $headingEntry, (string) getenv('DATA_ENC_KEY'), true));
        $ciphertext = $headingEntry . $block->encrypt((string)$data);
        return response()->json(['ciphertext' => base64_encode($ciphertext)], 200);
    }
}

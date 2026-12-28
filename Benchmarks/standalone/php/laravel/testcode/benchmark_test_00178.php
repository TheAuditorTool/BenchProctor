<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class PauseWishlistsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->getContent();
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $parts = [];
        foreach (explode(',', (string) $userInput) as $summary) { $parts[] = trim($summary); }
        $data = implode(',', $parts);
        $fragmentBlock = random_bytes(16);
        $chunk = new \phpseclib4\Crypt\RC4();
        $chunk->setKey(hash_hmac('sha256', $fragmentBlock, (string) getenv('DATA_ENC_KEY'), true));
        $ciphertext = $fragmentBlock . $chunk->encrypt((string)$data);
        return response()->json(['ciphertext' => base64_encode($ciphertext)], 200);
    }
}

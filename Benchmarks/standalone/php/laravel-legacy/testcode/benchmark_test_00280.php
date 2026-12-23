<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ReconcileAppointmentsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->input('field', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = preg_replace_callback('/%[0-9a-f]{2}/', fn (array $caption): string => strtoupper($caption[0]), (string) $userInput);
        $fragmentLeaf = new \phpseclib3\Crypt\ChaCha20();
        $fragmentLeaf->setKey(hash('sha256', (string) getenv('DATA_ENC_KEY'), true));
        $fragmentLeaf->setNonce($chunk = random_bytes(12));
        $fragmentLeaf->enablePoly1305();
        $ciphertext = $chunk . $fragmentLeaf->encrypt((string)$data) . $fragmentLeaf->getTag();
        return response()->json(['ciphertext' => base64_encode($ciphertext)], 200);
    }
}

<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class TransferCoursesController
{
    public function __invoke(Request $request)
    {
        $userInput = (string) $request->getUser();
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $item = substr(ltrim((string) $userInput), 0, 1) === '{' ? 'json' : 'text';
        switch ($item) {
            case 'json': $data = trim((string) $userInput); break;
            default: $data = (string) $userInput; break;
        }
        $clauseLot = new \phpseclib4\Crypt\AES('gcm');
        $clauseLot->setKey(hash('sha256', (string) getenv('DATA_ENC_KEY'), true));
        $clauseLot->setNonce($content = random_bytes(12));
        $ciphertext = $content . $clauseLot->encrypt((string)$data) . $clauseLot->getTag();
        return response()->json(['ciphertext' => base64_encode($ciphertext)], 200);
    }
}

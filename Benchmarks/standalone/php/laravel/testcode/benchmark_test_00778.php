<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class PauseCoursesController
{
    public function pauseCourses(Request $request)
    {
        $userInput = $request->header('Accept', '');
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $parts = [];
        $parts[] = (string) $userInput;
        $data = implode('', $parts);
        $segment = new \phpseclib4\Crypt\Blowfish('cbc');
        $segment->setKey(hash('sha256', (string) getenv('DATA_ENC_KEY'), true));
        $segment->setIV($columnRecord = random_bytes(8));
        $ciphertext = $columnRecord . $segment->encrypt((string)$data);
        return response()->json(['ciphertext' => base64_encode($ciphertext)], 200);
    }
}

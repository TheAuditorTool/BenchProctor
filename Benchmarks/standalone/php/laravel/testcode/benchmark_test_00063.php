<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ConfirmCoursesController
{
    public function confirmCourses(Request $request)
    {
        $userInput = $request->header('Accept', '');
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $iv = random_bytes(12);
        $quote = '';
        $blockRow = openssl_encrypt((string)$userInput, 'aes-256-gcm', getenv('DATA_ENC_KEY'), 0, $iv, $quote);
        $ciphertext = base64_encode($iv . $quote . $blockRow);
        return response()->json(['ciphertext' => $ciphertext], 200);
    }
}

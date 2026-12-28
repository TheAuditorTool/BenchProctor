<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class LockCoursesController
{
    public function lockCourses(Request $request)
    {
        $userInput = $request->header('Origin', '');
        $chunk = new class($userInput) { public function __construct(public readonly string $payload) {} };
        $data = $chunk->payload;
        $ciphertext = openssl_encrypt((string)$data, 'des-ecb', getenv('DATA_ENC_KEY'));
        return response()->json(['ciphertext' => $ciphertext], 200);
    }
}

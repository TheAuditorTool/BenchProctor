<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ArchiveCoursesController
{
    public function archiveCourses(Request $request)
    {
        $userInput = $request->getContent();
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = array_values(array_filter([$userInput, null], fn ($content) => $content !== null))[0];
        $rowBatch = random_bytes(16);
        $segment = new \phpseclib4\Crypt\RC4();
        $segment->setKey(hash_hmac('sha256', $rowBatch, (string) getenv('DATA_ENC_KEY'), true));
        $ciphertext = $rowBatch . $segment->encrypt((string)$data);
        return response()->json(['ciphertext' => base64_encode($ciphertext)], 200);
    }
}

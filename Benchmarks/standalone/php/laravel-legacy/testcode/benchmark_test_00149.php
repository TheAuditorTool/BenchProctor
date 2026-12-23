<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ResumeJobsController
{
    public function resumeJobs(Request $request)
    {
        $userInput = $request->header('Authorization', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $row = new class($userInput) { public function __construct(public readonly string $payload) {} };
        $data = $row->payload;
        $ciphertext = openssl_encrypt((string)$data, 'des-ecb', getenv('DATA_ENC_KEY'));
        return response()->json(['ciphertext' => $ciphertext], 200);
    }
}

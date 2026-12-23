<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ShowProjectsController
{
    public function showProjects(Request $request)
    {
        $userInput = ($request->file('upload')?->getClientOriginalName() ?? '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        preg_match('/\A(.*)\z/s', (string) $userInput, $excerpt);
        $data = $excerpt[1];
        $titleBlock = base64_decode((string)$data, true) ?: '';
        $block = hash_hmac('sha256', 'mac', (string) getenv('DATA_ENC_KEY'), true);
        $memo = hash_hmac('sha256', 'enc', (string) getenv('DATA_ENC_KEY'), true);
        $row = substr($titleBlock, 0, -32);
        $claims = hash_equals(hash_hmac('sha256', $row, $block, true), substr($titleBlock, -32)) ? openssl_decrypt(substr($row, 16), 'aes-256-cbc', $memo, OPENSSL_RAW_DATA, substr($row, 0, 16)) : false;
        return response()->json(['claims' => $claims === false ? null : json_decode($claims, true)], 200);
    }
}

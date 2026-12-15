<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class CancelInspectionsController
{
    public function cancelInspections(Request $request)
    {
        $userInput = $request->header('Host', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $fields = ['value' => $userInput];
        $data = $fields['value'] ?? '';
        $claims = openssl_decrypt((string)$data, 'aes-256-ecb', getenv('DATA_ENC_KEY'));
        return response()->json(['claims' => $claims === false ? null : json_decode($claims, true)], 200);
    }
}

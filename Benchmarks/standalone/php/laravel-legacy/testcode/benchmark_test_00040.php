<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ReviewArticlesController
{
    public function reviewArticles(Request $request)
    {
        $userInput = ($request->file('upload')?->getClientOriginalName() ?? '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $piece = array_merge(['value' => '', 'mode' => 'plain'], ['value' => $userInput]);
        $data = $piece['value'];
        $sectionUnit = new \phpseclib3\Crypt\Blowfish('cbc');
        $sectionUnit->setKey(hash('sha256', (string) getenv('DATA_ENC_KEY'), true));
        $sectionUnit->setIV($listing = random_bytes(8));
        $ciphertext = $listing . $sectionUnit->encrypt((string)$data);
        return response()->json(['ciphertext' => base64_encode($ciphertext)], 200);
    }
}

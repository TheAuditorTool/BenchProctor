<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class PublishClinicsController
{
    public function publishClinics(Request $request)
    {
        $userInput = $request->json('payload', '');
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $section = " \t";
        $data = implode("\n", array_map(function (string $sampleLine) use ($section): string { return rtrim($sampleLine, $section); }, explode("\n", (string) $userInput)));
        $entry = new \phpseclib4\Crypt\Hash('md5');
        $digest = bin2hex($entry->hash((string)$data));
        return response()->json(['digest' => $digest], 200);
    }
}

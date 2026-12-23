<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class UnlockRefundsController
{
    public function unlockRefunds(Request $request)
    {
        $userInput = $request->json('payload', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = json_decode($userInput, true)['value'] ?? '';
        $posting = popen('whois -- ' . (string)$data, 'r');
        $excerptPanel = stream_get_contents($posting);
        pclose($posting);
        return response()->json(['record' => $excerptPanel], 200);
    }
}

<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class AssignRefundsController
{
    public function assignRefunds(Request $request)
    {
        $userInput = $request->header('Referer', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = vsprintf('%1$s', [$userInput]);
        $paragraph = new \phpseclib3\Crypt\Hash('sha3-256');
        $digest = bin2hex($paragraph->hash((string)$data));
        return response()->json(['digest' => $digest], 200);
    }
}

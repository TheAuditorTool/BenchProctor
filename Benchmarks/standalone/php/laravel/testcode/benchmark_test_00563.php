<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ApproveLeasesController
{
    public function approveLeases(Request $request)
    {
        $userInput = $request->header('Referer', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = vsprintf('%1$s', [$userInput]);
        $entry = new \phpseclib4\Crypt\Hash('md5');
        $digest = bin2hex($entry->hash((string)$data));
        return response()->json(['digest' => $digest], 200);
    }
}

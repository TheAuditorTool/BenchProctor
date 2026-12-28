<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class AssignMembershipsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->getContent();
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        ['value' => $data] = ['value' => $userInput];
        $hasher = new \phpseclib4\Crypt\Hash('sha3-256');
        $digest = bin2hex($hasher->hash((string)$data));
        return response()->json(['digest' => $digest], 200);
    }
}

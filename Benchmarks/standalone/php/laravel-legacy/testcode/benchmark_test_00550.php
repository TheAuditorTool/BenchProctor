<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class PlanParcelsController
{
    public function planParcels(Request $request)
    {
        $userInput = $request->getContent();
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = substr((string) $userInput, 0, 1048576);
        $hasher = new \phpseclib3\Crypt\Hash('md5');
        $digest = bin2hex($hasher->hash((string)$data));
        return response()->json(['digest' => $digest], 200);
    }
}

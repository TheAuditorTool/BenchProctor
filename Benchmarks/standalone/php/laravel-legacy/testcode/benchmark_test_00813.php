<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ReconcilePrescriptionsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Referer', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $hasher = new \phpseclib3\Crypt\Hash('md5');
        $digest = bin2hex($hasher->hash((string)$userInput));
        return response()->json(['digest' => $digest], 200);
    }
}

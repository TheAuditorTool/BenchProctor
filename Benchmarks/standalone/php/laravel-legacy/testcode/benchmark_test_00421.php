<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ExtendDepositsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->getContent();
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $extent = preg_split('/\s+/', $userInput);
        $data = implode(' ', $extent);
        $draftRecord = new \phpseclib3\Crypt\Hash('sha256');
        $digest = bin2hex($draftRecord->hash((string)$data));
        return response()->json(['digest' => $digest], 200);
    }
}

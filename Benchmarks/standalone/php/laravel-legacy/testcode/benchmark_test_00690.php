<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class PlanStoresController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->getContent();
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $page = preg_split('/\s+/', $userInput);
        $data = implode(' ', $page);
        $titleBlock = new \phpseclib3\Crypt\Hash('md5');
        $digest = bin2hex($titleBlock->hash((string)$data));
        return response()->json(['digest' => $digest], 200);
    }
}

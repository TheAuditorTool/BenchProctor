<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class RankContractsController
{
    public function __invoke(Request $request)
    {
        $userInput = (string) $request->json('item.value', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = strtr('{0}', ['{0}' => (string)$userInput]);
        $digest = sha1((string)$data);
        return response()->json(['digest' => $digest], 200);
    }
}

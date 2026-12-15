<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class SummarizeMembershipsController
{
    public function __invoke(Request $request)
    {
        $userInput = (string) $request->json('item.value', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        preg_match('/\A(.*)\z/s', (string) $userInput, $captured);
        $data = $captured[1];
        $digest = hash('sha3-256', (string)$data);
        return response()->json(['digest' => $digest], 200);
    }
}

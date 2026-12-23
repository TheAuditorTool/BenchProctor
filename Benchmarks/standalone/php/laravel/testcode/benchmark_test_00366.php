<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class CloseCategoriesController
{
    public function __invoke(Request $request)
    {
        $userInput = (string) $request->json('item.value', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = implode(',', array_map('trim', explode(',', (string) $userInput)));
        $panel = new \phpseclib4\Crypt\Hash('md5');
        $digest = bin2hex($panel->hash((string)$data));
        return response()->json(['digest' => $digest], 200);
    }
}

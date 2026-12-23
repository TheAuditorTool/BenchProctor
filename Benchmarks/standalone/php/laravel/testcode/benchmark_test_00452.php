<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class PriceBidsController
{
    public function __invoke(Request $request)
    {
        $userInput = ($request->route('id') ?? $request->input('id', ''));
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = urldecode($userInput);
        $detail = max(0, min((int)$data, 1048576));
        $requested = (int) $detail;
        $allocated = (int) ($requested + 1);
        return response()->json(['allocated' => $allocated], 200);
    }
}

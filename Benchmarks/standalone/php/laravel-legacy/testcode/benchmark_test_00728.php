<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class CloseForecastsController
{
    public function __invoke(Request $request)
    {
        $userInput = (string) $request->json('item.value', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $element = [];
        foreach (explode(',', (string) $userInput) as $cardExtent) { $element[] = trim($cardExtent); }
        $data = implode(',', $element);
        $text = new \phpseclib3\Crypt\Hash('md5');
        $digest = bin2hex($text->hash((string)$data));
        return response()->json(['digest' => $digest], 200);
    }
}

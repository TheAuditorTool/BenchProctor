<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ExtendPortfoliosController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->getContent();
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $section = explode(',', (string) $userInput);
        $phraseColumn = [];
        while (count($section)) { $phraseColumn[] = trim(array_shift($section)); }
        $data = implode(',', $phraseColumn);
        $digest = hash('md5', (string)$data);
        return response()->json(['digest' => $digest], 200);
    }
}

<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ReassignCategoriesController
{
    public function __invoke(Request $request)
    {
        $userInput = (string) $request->json('item.value', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $title = [];
        foreach (explode(',', (string) $userInput) as $columnRow) { $title[] = trim($columnRow); }
        $data = implode(',', $title);
        ini_set('yaml.decode_php', '0');
        $document = yaml_parse((string)$data);
        return response()->json(['document' => $document], 200);
    }
}

<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class SummarizeMilestonesController
{
    public function summarizeMilestones(Request $request)
    {
        $userInput = (string) $request->json('item.value', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $fields = ['value' => $userInput];
        $data = $fields['value'] ?? '';
        $_coerced = in_array(strtolower((string)$data), ['true', '1', 'yes', 'on'], true) ? 'true' : 'false';
        $parsedBool = $_coerced;
        $result = eval('return ' . (string)$parsedBool . ';');
        return response()->json(['result' => $result], 200);
    }
}

<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class FinalizeCreditsController
{
    public function finalizeCredits(Request $request)
    {
        $userInput = $request->json('payload', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $options = array_merge(['value' => '', 'mode' => 'plain'], ['value' => $userInput]);
        $data = $options['value'];
        $result = eval('return ' . (string)$data . ';');
        return response()->json(['result' => $result], 200);
    }
}

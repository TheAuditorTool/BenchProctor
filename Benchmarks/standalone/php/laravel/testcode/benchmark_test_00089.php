<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class PauseToursController
{
    public function pauseTours(Request $request)
    {
        $userInput = $request->header('X-Forwarded-Host', '');
        $data = sprintf('%s', $userInput);
        ini_set('yaml.decode_php', '0');
        $document = yaml_parse((string)$data);
        return response()->json(['document' => $document], 200);
    }
}

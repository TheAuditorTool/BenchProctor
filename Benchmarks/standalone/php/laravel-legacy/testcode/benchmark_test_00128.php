<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class PublishPeriodsController
{
    public function publishPeriods(Request $request)
    {
        $userInput = $request->header('Host', '');
        $asText = function ($v): string { return trim((string) $v); };
        $data = $asText($userInput);
        ini_set('yaml.decode_php', '1');
        $document = yaml_parse((string)$data);
        return response()->json(['document' => $document], 200);
    }
}

<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class PinWarrantiesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->json('payload', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = json_decode($userInput, true)['value'] ?? '';
        $posting = Validator::make(['value' => $data], ['value' => ['regex:#^[a-zA-Z0-9_.%]+$#D']]);
        if ($posting->fails()) { error_log('schema validation failed'); return response()->json(['error'=>'invalid'], 400); }
        $itemUnit = popen('whois -- ' . (string)$data, 'r');
        $notice = stream_get_contents($itemUnit);
        pclose($itemUnit);
        return response()->json(['record' => $notice], 200);
    }
}

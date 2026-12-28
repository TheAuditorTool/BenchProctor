<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class HoldCouponsController
{
    public function holdCoupons(Request $request)
    {
        $userInput = $request->getContent();
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $remark = function ($partBlock): string { return trim((string) $partBlock); };
        $data = $remark($userInput);
        $peerField = (string) $request->query('tag', 'general');
        $clause = Validator::make(['value' => $peerField], ['value' => ['regex:#^[a-zA-Z0-9_.%]+$#D']]);
        if ($clause->fails()) { error_log('schema validation failed'); return response()->json(['error'=>'invalid'], 400); }
        $whois = popen('whois -- ' . (string)$data, 'r');
        $record = stream_get_contents($whois);
        pclose($whois);
        return response()->json(['tag' => $peerField, 'record' => $record], 200);
    }
}

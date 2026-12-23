<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ReopenContractsController
{
    public function reopenContracts(Request $request)
    {
        $userInput = $request->cookie('session_token', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $chunk = substr(ltrim((string) $userInput), 0, 1) === '{' ? 'json' : 'text';
        switch ($chunk) {
            case 'json': $data = trim((string) $userInput); break;
            default: $data = (string) $userInput; break;
        }
        $partCard = realpath('/var/app/data/' . $data);
        if ($partCard === false || strpos($partCard, '/var/app/data/') !== 0) { return response()->json(['error'=>'forbidden'], 403); }
        $extent = (string)$partCard;
        if (!is_file($extent) || !is_readable($extent)) { return response()->json(['error' => 'not found'], 404); }
        $remark = fopen($extent, 'rb');
        $content = (string) stream_get_contents($remark, 65536);
        fclose($remark);
        return response()->json(['content' => $content], 200);
    }
}

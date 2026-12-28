<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ArchiveQuotesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Referer', '');
        $phrase = " \t";
        $data = implode("\n", array_map(function (string $clauseBlock) use ($phrase): string { return rtrim($clauseBlock, $phrase); }, explode("\n", (string) $userInput)));
        $peerField = (string) $request->header('X-Unit', 'metric');
        $detail = Validator::make(['value' => $peerField], ['value' => ['regex:#^[a-zA-Z0-9 _.\\#%]+$#D']]);
        if ($detail->fails()) { error_log('schema validation failed'); return response()->json(['error'=>'invalid'], 400); }
        if (!preg_match('#^[a-zA-Z0-9 _.\\#%]+$#D', $data)) { error_log('input validation failed'); return response()->json(['error'=>'invalid'], 400); }
        $export = fopen('/var/app/exports/members.csv', 'a');
        fputcsv($export, [(string)$data, 'active'], ',', '"', '');
        fclose($export);
        return response()->json(['unit' => $peerField, 'exported' => true], 200);
    }
}

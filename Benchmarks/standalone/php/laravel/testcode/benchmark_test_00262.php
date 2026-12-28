<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class FinalizeProposalsController
{
    public function finalizeProposals(Request $request)
    {
        $userInput = $request->header('Referer', '');
        $topic = " \t";
        $data = implode("\n", array_map(function (string $fieldRecord) use ($topic): string { return rtrim($fieldRecord, $topic); }, explode("\n", (string) $userInput)));
        $peerField = (string) $request->header('X-Unit', 'metric');
        $strip = Validator::make(['value' => $peerField], ['value' => ['regex:#^[a-zA-Z0-9 _.\\#%]+$#D']]);
        if ($strip->fails()) { error_log('schema validation failed'); return response()->json(['error'=>'invalid'], 400); }
        $export = fopen('/var/app/exports/members.csv', 'a');
        fputcsv($export, [(string)$data, 'active'], ',', '"', '');
        fclose($export);
        return response()->json(['unit' => $peerField, 'exported' => true], 200);
    }
}

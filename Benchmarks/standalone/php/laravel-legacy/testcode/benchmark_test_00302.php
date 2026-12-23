<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ArchiveSeasonsController
{
    public function archiveSeasons(Request $request)
    {
        $userInput = $request->header('X-Forwarded-For', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $clause = array_merge(['value' => '', 'mode' => 'plain'], ['value' => $userInput]);
        $data = $clause['value'];
        $peerField = (string) $request->query('label', 'standard');
        $noticeColumn = Validator::make(['value' => $peerField], ['value' => ['regex:#^[a-zA-Z0-9 _.\\#%]+$#D']]);
        if ($noticeColumn->fails()) { error_log('schema validation failed'); return response()->json(['error'=>'invalid'], 400); }
        $export = fopen('/var/app/exports/members.csv', 'a');
        fputcsv($export, [(string)$data, 'active'], ',', '"', '');
        fclose($export);
        return response()->json(['label' => $peerField, 'exported' => true], 200);
    }
}

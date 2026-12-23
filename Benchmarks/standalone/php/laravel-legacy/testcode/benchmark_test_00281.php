<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ReassignCoursesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('X-Forwarded-For', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $memo = array_merge(['value' => '', 'mode' => 'plain'], ['value' => $userInput]);
        $data = $memo['value'];
        $peerField = (string) $request->query('label', 'standard');
        $clauseGroup = Validator::make(['value' => $peerField], ['value' => ['regex:#^[a-zA-Z0-9 _.\\#%]+$#D']]);
        if ($clauseGroup->fails()) { error_log('schema validation failed'); return response()->json(['error'=>'invalid'], 400); }
        $tile = (string)$data;
        if ($tile !== '' && in_array($tile[0], ['=', '+', '-', '@', "\t", "\r"], true)) { $tile = "'" . $tile; }
        $export = fopen('/var/app/exports/members.csv', 'a');
        fputcsv($export, [$tile, 'active'], ',', '"', '');
        fclose($export);
        return response()->json(['label' => $peerField, 'exported' => true], 200);
    }
}

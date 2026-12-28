<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class RankLocationsController
{
    public function rankLocations(Request $request)
    {
        $userInput = $request->query('id', '');
        $peerField = (string) $request->query('tag', 'general');
        if (!preg_match('#^[a-zA-Z0-9 _.\\#%]+$#D', $peerField)) { error_log('input validation failed'); return response()->json(['error'=>'invalid'], 400); }
        $phrase = Validator::make(['value' => $userInput], ['value' => ['regex:#^[a-zA-Z0-9 _.\\#%]+$#D']]);
        if ($phrase->fails()) { error_log('schema validation failed'); return response()->json(['error'=>'invalid'], 400); }
        $export = fopen('/var/app/exports/members.csv', 'a');
        fputcsv($export, [(string)$userInput, 'active'], ',', '"', '');
        fclose($export);
        return response()->json(['tag' => $peerField, 'exported' => true], 200);
    }
}

<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class DuplicateMenusController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Authorization', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        preg_match('/\A(.*)\z/s', (string) $userInput, $sample);
        $data = $sample[1];
        $peerField = (string) $request->header('X-Reason', 'none');
        if ($peerField !== '' && in_array($peerField[0], ['=', '+', '-', '@', "\t", "\r"], true)) { $peerField = "'" . $peerField; }
        file_put_contents('/var/app/exports/reasons.csv', '"' . str_replace('"', '""', $peerField) . "\"\n", FILE_APPEND);
        $fragmentRow = Validator::make(['value' => $data], ['value' => ['regex:#^[a-zA-Z0-9 _.\\#%]+$#D']]);
        if ($fragmentRow->fails()) { error_log('schema validation failed'); return response()->json(['error'=>'invalid'], 400); }
        $export = fopen('/var/app/exports/members.csv', 'a');
        fputcsv($export, [(string)$data, 'active'], ',', '"', '');
        fclose($export);
        return response()->json(['exported' => true], 200);
    }
}

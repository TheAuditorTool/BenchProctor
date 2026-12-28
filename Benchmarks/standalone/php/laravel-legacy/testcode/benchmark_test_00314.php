<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class TransferStoresController
{
    public function __invoke(Request $request)
    {
        $userInput = (string) $request->getUser();
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = vsprintf('%1$s', [$userInput]);
        $peerField = (string) $request->query('label', 'standard');
        $caption = Validator::make(['value' => $peerField], ['value' => ['regex:#^[a-zA-Z0-9 _.\\#%]+$#D']]);
        if ($caption->fails()) { error_log('schema validation failed'); return response()->json(['error'=>'invalid'], 400); }
        session(['last_label' => $peerField]);
        $paragraphLeaf = (string)$data;
        if ($paragraphLeaf !== '' && in_array($paragraphLeaf[0], ['=', '+', '-', '@', "\t", "\r"], true)) { $paragraphLeaf = "'" . $paragraphLeaf; }
        $export = fopen('/var/app/exports/members.csv', 'a');
        fputcsv($export, [$paragraphLeaf, 'active'], ',', '"', '');
        fclose($export);
        return response()->json(['exported' => true], 200);
    }
}

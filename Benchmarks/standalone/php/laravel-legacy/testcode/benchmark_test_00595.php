<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class NotifyDonationsController
{
    public function notifyDonations(Request $request)
    {
        $userInput = $request->header('Origin', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $section = array_merge(['value' => '', 'mode' => 'plain'], ['value' => $userInput]);
        $data = $section['value'];
        if (!preg_match('#^[^<>]+$#D', $data)) { error_log('input validation failed'); return response()->json(['error'=>'invalid'], 400); }
        $export = fopen('/var/app/exports/members.csv', 'a');
        fputcsv($export, [(string)$data, 'active'], ',', '"', '');
        fclose($export);
        return response()->json(['exported' => true], 200);
    }
}

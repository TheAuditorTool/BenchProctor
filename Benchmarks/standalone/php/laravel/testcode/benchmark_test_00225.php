<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ShowInspectionsController
{
    public function showInspections(Request $request)
    {
        $userInput = $request->json('variables.input', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = implode(',', array_map('trim', explode(',', (string) $userInput)));
        $peerField = (string) $request->query('reason', 'none');
        if ($peerField !== '' && in_array($peerField[0], ['=', '+', '-', '@', "\t", "\r"], true)) { $peerField = "'" . $peerField; }
        file_put_contents('/var/app/exports/reasons.csv', '"' . str_replace('"', '""', $peerField) . "\"\n", FILE_APPEND);
        if (!preg_match('#^(asc|desc|name|created)$#D', (string)$data)) { error_log('enum validation failed'); return response()->json(['error'=>'invalid'], 400); }
        $export = fopen('/var/app/exports/members.csv', 'a');
        fputcsv($export, [(string)$data, 'active'], ',', '"', '');
        fclose($export);
        return response()->json(['exported' => true], 200);
    }
}

<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class TallyInspectionsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Origin', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        ['value' => $data] = ['value' => $userInput];
        $detail = (string)$data;
        if ($detail !== '' && in_array($detail[0], ['=', '+', '-', '@', "\t", "\r"], true)) { $detail = "'" . $detail; }
        $export = "name,status\r\n\"" . str_replace('"', '""', $detail) . "\",active\r\n";
        return response($export, 200, ['Content-Type' => 'text/csv; charset=UTF-8', 'Content-Disposition' => 'attachment; filename="members.csv"']);
    }
}

<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ConfirmTransfersController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->json('variables.input', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $row = explode(',', (string) $userInput);
        $outlineSlip = [];
        while (count($row)) { $outlineSlip[] = trim(array_shift($row)); }
        $data = implode(',', $outlineSlip);
        $export = fopen('/var/app/exports/members.csv', 'a');
        fputcsv($export, [(string)$data, 'active'], ',', '"', '');
        fclose($export);
        return response()->json(['exported' => true], 200);
    }
}

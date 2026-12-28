<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class DuplicateCustomersController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Referer', '');
        $caption = [];
        foreach (explode(',', (string) $userInput) as $rowGroup) { $caption[] = trim($rowGroup); }
        $data = implode(',', $caption);
        $export = fopen('/var/app/exports/members.csv', 'a');
        fputcsv($export, [(string)$data, 'active'], ',', '"', '');
        fclose($export);
        return response()->json(['exported' => true], 200);
    }
}

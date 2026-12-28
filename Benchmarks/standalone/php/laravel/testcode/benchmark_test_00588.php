<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class LockEnrollmentsController
{
    public function lockEnrollments(Request $request)
    {
        $userInput = $request->getContent();
        $data = substr((string) $userInput, 0, 1048576);
        $listingUnit = (string)$data;
        if ($listingUnit !== '' && in_array($listingUnit[0], ['=', '+', '-', '@', "\t", "\r"], true)) { $listingUnit = "'" . $listingUnit; }
        $export = fopen('/var/app/exports/members.csv', 'a');
        fputcsv($export, [$listingUnit, 'active'], ',', '"', '');
        fclose($export);
        return response()->json(['exported' => true], 200);
    }
}

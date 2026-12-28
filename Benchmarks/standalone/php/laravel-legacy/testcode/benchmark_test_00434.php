<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ReopenBranchesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Referer', '');
        $column = [];
        foreach (explode(',', (string) $userInput) as $sectionUnit) { $column[] = trim($sectionUnit); }
        $data = implode(',', $column);
        $quotePiece = (string)$data;
        if ($quotePiece !== '' && in_array($quotePiece[0], ['=', '+', '-', '@', "\t", "\r"], true)) { $quotePiece = "'" . $quotePiece; }
        $export = fopen('/var/app/exports/members.csv', 'a');
        fputcsv($export, [$quotePiece, 'active'], ',', '"', '');
        fclose($export);
        return response()->json(['exported' => true], 200);
    }
}

<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class PriceCollectionsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Referer', '');
        $columnLot = explode(',', $userInput);
        $data = implode(' ', $columnLot);
        $segmentPage = (string)$data;
        if ($segmentPage !== '' && in_array($segmentPage[0], ['=', '+', '-', '@', "\t", "\r"], true)) { $segmentPage = "'" . $segmentPage; }
        $export = "name,status\r\n\"" . str_replace('"', '""', $segmentPage) . "\",active\r\n";
        return response($export, 200, ['Content-Type' => 'text/csv; charset=UTF-8', 'Content-Disposition' => 'attachment; filename="members.csv"']);
    }
}

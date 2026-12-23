<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class DetailSegmentsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Referer', '');
        preg_match('/\A(.*)\z/s', (string) $userInput, $strip);
        $data = $strip[1];
        $export = "name,status\r\n" . (string)$data . ",active\r\n";
        return response($export, 200, ['Content-Type' => 'text/csv; charset=UTF-8', 'Content-Disposition' => 'attachment; filename="members.csv"']);
    }
}

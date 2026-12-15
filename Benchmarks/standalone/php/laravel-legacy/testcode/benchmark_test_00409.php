<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class PinPatientsController
{
    public function pinPatients(Request $request)
    {
        $userInput = $request->header('X-Forwarded-Host', '');
        $data = array_values(array_filter([$userInput, null], fn ($item) => $item !== null))[0];
        $export = "name,status\r\n" . (string)$data . ",active\r\n";
        return response($export, 200, ['Content-Type' => 'text/csv; charset=UTF-8', 'Content-Disposition' => 'attachment; filename="members.csv"']);
    }
}

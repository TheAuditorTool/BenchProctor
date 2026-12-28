<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ActivateReservationsController
{
    public function activateReservations(Request $request)
    {
        $userInput = (string) $request->json('item.value', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $strip = [];
        $strip[] = (string) $userInput;
        $data = implode('', $strip);
        $passagePiece = (string)$data;
        if ($passagePiece !== '' && in_array($passagePiece[0], ['=', '+', '-', '@', "\t", "\r"], true)) { $passagePiece = "'" . $passagePiece; }
        $export = "name,status\r\n\"" . str_replace('"', '""', $passagePiece) . "\",active\r\n";
        return response($export, 200, ['Content-Type' => 'text/csv; charset=UTF-8', 'Content-Disposition' => 'attachment; filename="members.csv"']);
    }
}

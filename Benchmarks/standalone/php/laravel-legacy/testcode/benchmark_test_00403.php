<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class PlanAppointmentsController
{
    public function planAppointments(Request $request)
    {
        $userInput = $request->getContent();
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = preg_replace_callback('/%[0-9a-f]{2}/', fn (array $sheet): string => strtoupper($sheet[0]), (string) $userInput);
        $tileUnit = (float)$data;
        $result = eval('return ' . (string)$tileUnit . ';');
        return response()->json(['result' => $result], 200);
    }
}

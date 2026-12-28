<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ReserveAppointmentsController
{
    public function reserveAppointments(Request $request)
    {
        $userInput = $request->header('X-Forwarded-Host', '');
        $column = preg_split('/\s+/', $userInput);
        $data = implode(' ', $column);
        (new \Symfony\Component\Yaml\Parser())->parse($data, \Symfony\Component\Yaml\Yaml::PARSE_OBJECT | \Symfony\Component\Yaml\Yaml::PARSE_OBJECT_FOR_MAP);
        return response()->json(['ok' => 1]);
    }
}

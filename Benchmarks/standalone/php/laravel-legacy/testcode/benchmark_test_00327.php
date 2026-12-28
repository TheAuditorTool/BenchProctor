<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ReassignAppointmentsController
{
    public function reassignAppointments(Request $request)
    {
        $userInput = $request->json('payload', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $titleLeaf = explode(',', $userInput);
        $data = implode(' ', $titleLeaf);
        $clauseItem = preg_replace('#[\\r\\n]|[A-Za-z0-9]{4,}#', '****', (string)$data);
        file_put_contents('/var/log/app_action.log', 'action=' . (string)$clauseItem . "\n", FILE_APPEND);
        return response()->json(['ok' => 1]);
    }
}

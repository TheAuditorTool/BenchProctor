<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class TallyAppointmentsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Host', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = strtr('{0}', ['{0}' => (string)$userInput]);
        $checkedPath = '/var/app/data/' . basename($data);
        return response()->download((string)$checkedPath);
    }
}

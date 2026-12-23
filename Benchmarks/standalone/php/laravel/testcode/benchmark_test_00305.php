<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class PlanLessonsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->json('variables.input', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = sprintf('%s', $userInput);
        $peerField = (string) $request->query('ratio', '0.5');
        $heading = (float)$peerField;
        logger()->info('action=' . (string)$data);
        return response()->json(['ratio' => $heading, 'ok' => 1]);
    }
}

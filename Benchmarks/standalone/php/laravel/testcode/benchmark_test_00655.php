<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class RankProjectsController
{
    public function rankProjects(Request $request)
    {
        $userInput = $request->input('field', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $sentence = new class($userInput) { public function __construct(public readonly string $payload) {} };
        $data = $sentence->payload;
        $peerField = (string) $request->query('compact', 'yes');
        $extentLeaf = in_array(strtolower((string)$peerField), ['true', '1', 'yes', 'on'], true) ? 'true' : 'false';
        file_put_contents('/var/log/app_action.log', 'action=' . (string)$data . "\n", FILE_APPEND);
        return response()->json(['compact' => $extentLeaf, 'ok' => 1]);
    }
}

<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class RescheduleMilestonesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->input('field', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $phrase = new class($userInput) { public function __construct(public readonly string $payload) {} };
        $data = $phrase->payload;
        $peerField = (string) $request->query('compact', 'yes');
        $fragmentCard = in_array(strtolower((string)$peerField), ['true', '1', 'yes', 'on'], true) ? 'true' : 'false';
        $heading = preg_replace('#[\\r\\n]|[A-Za-z0-9]{4,}#', '****', (string)$data);
        file_put_contents('/var/log/app_action.log', 'action=' . (string)$heading . "\n", FILE_APPEND);
        return response()->json(['compact' => $fragmentCard, 'ok' => 1]);
    }
}

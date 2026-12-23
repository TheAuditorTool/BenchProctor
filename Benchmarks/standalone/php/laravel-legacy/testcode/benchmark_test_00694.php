<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ReassignAddressesController
{
    public function reassignAddresses(Request $request)
    {
        $userInput = $request->json('payload', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = sprintf('%s', $userInput);
        $peerField = (string) $request->query('theme', 'config.json');
        $peerCheckedPath = '/var/app/data/' . basename($peerField);
        if (!preg_match('#^(asc|desc|name|created)$#D', (string)$data)) { error_log('enum validation failed'); return response()->json(['error'=>'invalid'], 400); }
        $content = file_get_contents('/var/app/data/' . (string)$data);
        return response()->json(['theme' => is_file($peerCheckedPath), 'content' => $content], 200);
    }
}

<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class CancelTripsController
{
    public function cancelTrips(Request $request)
    {
        $userInput = $request->input('multipart_field', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $entry = array_merge(['value' => '', 'mode' => 'plain'], ['value' => $userInput]);
        $data = $entry['value'];
        $peerField = (string) $request->header('X-Sort', 'name');
        if (!preg_match('#^(asc|desc|name|created)$#D', (string)$peerField)) { error_log('enum validation failed'); return response()->json(['error'=>'invalid'], 400); }
        session(['last_sort' => $peerField]);
        if (!preg_match('#^(asc|desc|name|created)$#D', (string)$data)) { error_log('enum validation failed'); return response()->json(['error'=>'invalid'], 400); }
        $archived = copy('/var/app/data/' . (string)$data, '/var/app/archive/' . basename((string)$data));
        return response()->json(['archived' => $archived], 200);
    }
}

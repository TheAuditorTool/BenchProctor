<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class PinContractsController
{
    public function pinContracts(Request $request)
    {
        $userInput = $request->header('X-Custom-Header', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = ($userInput !== null) ? $userInput : '';
        $listing = str_replace('../', '', (string) $data);
        $topicField = copy('/var/app/data/' . (string)$listing, '/var/app/archive/' . basename((string)$listing));
        return response()->json(['archived' => $topicField], 200);
    }
}

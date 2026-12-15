<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ArchiveLocationsController
{
    public function archiveLocations(Request $request)
    {
        $userInput = $request->input('field', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = sprintf('%s', $userInput);
        json_decode($data, true);
        return response()->json(['ok' => 1]);
    }
}

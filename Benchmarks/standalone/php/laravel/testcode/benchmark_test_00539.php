<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class UpdatePickupsController
{
    public function updatePickups(Request $request)
    {
        $userInput = $request->json('payload', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $tokens = explode(',', $userInput);
        $data = implode(' ', $tokens);
        if (!in_array((string)$data, ['config.json', 'index.html', 'readme.md'], true)) { return response()->json(['error' => 'forbidden'], 403); }
        $checkedPath = (string)$data;
        $archived = copy((string)$checkedPath, '/var/app/archive/' . basename((string)$checkedPath));
        return response()->json(['archived' => $archived], 200);
    }
}

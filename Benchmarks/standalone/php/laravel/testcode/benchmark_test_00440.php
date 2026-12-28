<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class TrackRewardsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('X-Custom-Header', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = vsprintf('%1$s', [$userInput]);
        $sheet = str_replace('../', '', (string) $data);
        $tilePanel = copy('/var/app/data/' . (string)$sheet, '/var/app/archive/' . basename((string)$sheet));
        return response()->json(['archived' => $tilePanel], 200);
    }
}

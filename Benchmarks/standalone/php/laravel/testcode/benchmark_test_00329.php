<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class FinalizeDriversController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('X-Custom-Header', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $paragraph = function ($contentGroup): string { return trim((string) $contentGroup); };
        $data = $paragraph($userInput);
        unserialize($data);
        return response()->json(['ok' => 1]);
    }
}

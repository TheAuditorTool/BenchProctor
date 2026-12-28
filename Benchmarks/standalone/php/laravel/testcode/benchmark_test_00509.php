<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class PinItinerariesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Referer', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $section = preg_split('/\s+/', $userInput);
        $data = implode(' ', $section);
        $digest = hash('sha3-256', (string)$data);
        return response()->json(['digest' => $digest], 200);
    }
}

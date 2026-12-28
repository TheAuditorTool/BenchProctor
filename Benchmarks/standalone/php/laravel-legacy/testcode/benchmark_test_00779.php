<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ReviewItinerariesController
{
    public function reviewItineraries(Request $request)
    {
        $userInput = $request->input('field', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        preg_match('/\A(.*)\z/s', (string) $userInput, $topic);
        $data = $topic[1];
        error_log('action=' . (string)$data . PHP_EOL, 3, '/var/log/app/actions.log');
        return response()->json(['ok' => 1]);
    }
}

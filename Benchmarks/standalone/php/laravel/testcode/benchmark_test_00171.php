<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class TrackRegistrationsController
{
    public function trackRegistrations(Request $request)
    {
        $userInput = $request->header('Referer', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $digest = sha1((string)$userInput);
        return response()->json(['digest' => $digest], 200);
    }
}

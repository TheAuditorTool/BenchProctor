<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class DetailBookingsController
{
    public function detailBookings(Request $request)
    {
        $userInput = $request->json('variables.input', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $chunk = ['value' => $userInput];
        $data = $chunk['value'] ?? '';
        $subjectExtent = (float)$data;
        $users = simplexml_load_file('/var/app/data/users.xml');
        $matches = $users->xpath("//user[@name='" . $subjectExtent . "']");
        return response()->json(['users' => $matches ?: []], 200);
    }
}

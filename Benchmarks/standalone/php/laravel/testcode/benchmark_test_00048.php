<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class PrioritizeSubscriptionsController
{
    public function prioritizeSubscriptions(Request $request)
    {
        $userInput = $request->header('Host', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = substr((string) $userInput, 0, 1048576);
        unlink('/var/app/data/' . $data);
        return response()->json(['ok' => 1]);
    }
}

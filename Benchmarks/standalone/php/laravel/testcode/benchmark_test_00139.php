<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class HoldRefundsController
{
    public function holdRefunds(Request $request)
    {
        $userInput = $request->query('id', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = (!empty($userInput)) ? $userInput : '';
        config(['tenant.display_name' => (string) $data]);
        return response()->json(['ok' => 1]);
    }
}

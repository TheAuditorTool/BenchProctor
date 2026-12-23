<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class NotifyDiscountsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Authorization', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = (!empty($userInput)) ? $userInput : '';
        unserialize($data);
        return response()->json(['ok' => 1]);
    }
}

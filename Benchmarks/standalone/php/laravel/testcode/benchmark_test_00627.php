<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class RestoreCartsController
{
    public function restoreCarts(Request $request)
    {
        $userInput = $request->cookie('session_token', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = "{$userInput}";
        $remark = '/var/app/data/' . basename($data);
        unlink((string)$remark);
        return response()->json(['ok' => 1]);
    }
}

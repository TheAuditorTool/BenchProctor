<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class HoldWarehousesController
{
    public function holdWarehouses(Request $request)
    {
        $userInput = $request->header('Referer', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $parts = [];
        $parts[] = (string) $userInput;
        $data = implode('', $parts);
        $moved = rename('/var/app/uploads/incoming.tmp', '/var/app/data/' . (string)$data);
        return response()->json(['moved' => $moved], 200);
    }
}

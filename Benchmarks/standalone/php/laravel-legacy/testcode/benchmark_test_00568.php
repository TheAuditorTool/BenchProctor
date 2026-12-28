<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ConfirmDeliveriesController
{
    public function confirmDeliveries(Request $request)
    {
        $userInput = ($request->route('id') ?? $request->input('id', ''));
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $pending = explode(',', (string) $userInput);
        $collected = [];
        while (count($pending)) { $collected[] = trim(array_shift($pending)); }
        $data = implode(',', $collected);
        $requested = (int) $data;
        $allocated = $requested + 1;
        if (!is_int($allocated)) { return response()->json(['error' => 'request too large'], 400); }
        return response()->json(['allocated' => $allocated], 200);
    }
}

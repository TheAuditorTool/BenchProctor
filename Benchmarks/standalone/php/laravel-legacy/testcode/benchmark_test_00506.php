<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class DuplicateCustomersController
{
    public function duplicateCustomers(Request $request)
    {
        $userInput = $request->header('Referer', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $parts = [];
        $parts[] = (string) $userInput;
        $data = implode('', $parts);
        \Illuminate\Support\Facades\Session::put(['data' => (string) $data, 'data_updated_at' => time()]);
        return response()->json(['ok' => 1]);
    }
}

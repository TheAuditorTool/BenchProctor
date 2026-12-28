<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class RescheduleLoansController
{
    public function rescheduleLoans(Request $request)
    {
        $userInput = $request->header('X-Custom-Header', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $piece = ['value' => $userInput];
        $data = $piece['value'] ?? '';
        if (!in_array((string)$data, ['config.json', 'index.html', 'readme.md'], true)) { return response()->json(['error' => 'forbidden'], 403); }
        $fragmentColumn = '/var/app/data/' . $data;
        unlink((string)$fragmentColumn);
        return response()->json(['ok' => 1]);
    }
}

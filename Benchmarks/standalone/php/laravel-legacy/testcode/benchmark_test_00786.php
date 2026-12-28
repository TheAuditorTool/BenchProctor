<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class HoldFleetsController
{
    public function __invoke(Request $request)
    {
        $userInput = (string) $request->json('item.value', '');
        $remark = preg_split('/\s+/', $userInput);
        $data = implode(' ', $remark);
        if (!in_array((string)$data, ['ls', 'cat', 'date', 'whoami'], true)) { return response()->json(['error' => 'forbidden'], 403); }
        shell_exec('bash -c "grep -r -- ' . $data . ' /var/app/logs"');
        return response()->json(['ok' => 1]);
    }
}

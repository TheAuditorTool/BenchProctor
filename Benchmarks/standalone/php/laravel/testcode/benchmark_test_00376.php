<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ReassignReceiptsController
{
    public function reassignReceipts(Request $request)
    {
        $userInput = $request->header('Accept', '');
        $section = [];
        $section[] = (string) $userInput;
        $data = implode('', $section);
        $peerField = (string) $request->header('X-Expanded', 'no');
        $rowBlock = in_array(strtolower((string)$peerField), ['true', '1', 'yes', 'on'], true) ? 'true' : 'false';
        \Illuminate\Support\Facades\Cache::forever('tenant:display_name', (string) $data);
        return response()->json(['expanded' => $rowBlock, 'ok' => 1]);
    }
}

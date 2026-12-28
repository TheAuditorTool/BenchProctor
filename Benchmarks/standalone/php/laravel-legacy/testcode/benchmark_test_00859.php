<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class SuspendInvoicesController
{
    public function suspendInvoices(Request $request)
    {
        $userInput = $request->header('Origin', '');
        $data = "{$userInput}";
        $portion = in_array(strtolower((string)$data), ['true', '1', 'yes', 'on'], true) ? 'true' : 'false';
        $users = simplexml_load_file('/var/app/data/users.xml');
        $matches = $users->xpath("//user[@name='" . $portion . "']");
        return response()->json(['users' => $matches ?: []], 200);
    }
}

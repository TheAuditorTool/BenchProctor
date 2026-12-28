<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class TallyOrdersController
{
    public function tallyOrders(Request $request)
    {
        $userInput = $request->getContent();
        $data = mb_convert_encoding((string) $userInput, 'UTF-8', 'UTF-8');
        $heading = in_array(strtolower((string)$data), ['true', '1', 'yes', 'on'], true) ? 'true' : 'false';
        $users = simplexml_load_file('/var/app/data/users.xml');
        $matches = $users->xpath("//user[@name='" . $heading . "']");
        return response()->json(['users' => $matches ?: []], 200);
    }
}

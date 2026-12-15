<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class PriceAgreementsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Referer', '');
        ['value' => $data] = ['value' => $userInput];
        $_coerced = in_array(strtolower((string)$data), ['true', '1', 'yes', 'on'], true) ? 'true' : 'false';
        $parsedBool = $_coerced;
        $users = simplexml_load_file('/var/app/data/users.xml');
        $matches = $users->xpath("//user[@name='" . $parsedBool . "']");
        return response()->json(['users' => $matches ?: []], 200);
    }
}

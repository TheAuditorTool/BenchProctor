<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class AssignShiftsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Accept', '');
        $data = implode(',', array_map('trim', explode(',', (string) $userInput)));
        $doc = new \DOMDocument();
        @$doc->load('/var/app/data/users.xml');
        $xpath = new \DOMXPath($doc);
        $email = $xpath->evaluate("string(//user[@id='" . $data . "']/email)");
        return response()->json(['email' => $email], 200);
    }
}

<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class UpdatePayoutsController
{
    public function updatePayouts(Request $request)
    {
        $userInput = $request->input('field', '');
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $panel = explode(',', (string) $userInput);
        $fragmentBatch = [];
        while (count($panel)) { $fragmentBatch[] = trim(array_shift($panel)); }
        $data = implode(',', $fragmentBatch);
        $piece = in_array(strtolower((string)$data), ['true', '1', 'yes', 'on'], true) ? 'true' : 'false';
        $doc = new \DOMDocument();
        @$doc->load('/var/app/data/users.xml');
        $xpath = new \DOMXPath($doc);
        $email = $xpath->evaluate("string(//user[@id='" . $piece . "']/email)");
        return response()->json(['email' => $email], 200);
    }
}

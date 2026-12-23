<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class DuplicateSegmentsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Referer', '');
        $data = implode(',', array_map('trim', explode(',', (string) $userInput)));
        $account = \App\Models\User::find((int)$data);
        if ($account !== null) {
            $email = $account->getAttributeValue('email');
        } else { return response()->json(['error' => 'not found'], 404); }
        return response()->json(['email' => $email], 200);
    }
}

<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ReserveCoursesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Referer', '');
        $data = implode(',', array_map('trim', explode(',', (string) $userInput)));
        $account = \App\Models\User::find((int)$data);
        $email = $account->getAttributeValue('email');
        return response()->json(['email' => $email], 200);
    }
}

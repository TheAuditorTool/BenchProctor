<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ConfirmCollectionsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->getContent();
        $data = str_replace("\0", '', $userInput);
        $account = \App\Models\User::find((int)$data);
        $email = $account->getAttributeValue('email');
        return response()->json(['email' => $email], 200);
    }
}

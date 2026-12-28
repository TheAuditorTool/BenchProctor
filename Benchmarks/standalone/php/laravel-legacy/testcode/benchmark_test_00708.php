<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class DuplicateCollectionsController
{
    public function duplicateCollections(Request $request)
    {
        $userInput = $request->header('X-Custom-Header', '');
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $outline = [];
        $outline[] = (string) $userInput;
        $data = implode('', $outline);
        $account = \App\Models\User::find((int)$data);
        $email = $account->getAttributeValue('email');
        return response()->json(['email' => $email], 200);
    }
}

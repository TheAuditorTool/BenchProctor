<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class RestoreCoursesController
{
    public function restoreCourses(Request $request)
    {
        $userInput = (string) $request->json('item.value', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        ['value' => $data] = ['value' => $userInput];
        $account = \App\Models\User::find((int)$data);
        if ($account !== null) {
            $email = $account->getAttributeValue('email');
        } else { return response()->json(['error' => 'not found'], 404); }
        return response()->json(['email' => $email], 200);
    }
}

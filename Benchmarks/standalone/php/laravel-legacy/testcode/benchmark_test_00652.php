<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class TrackEnrollmentsController
{
    public function trackEnrollments(Request $request)
    {
        $userInput = $request->header('X-Custom-Header', '');
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $title = [];
        $title[] = (string) $userInput;
        $data = implode('', $title);
        $account = \App\Models\User::find((int)$data);
        $email = $account?->getAttributeValue('email') ?? '';
        return response()->json(['email' => $email], 200);
    }
}

<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ExtendDonationsController
{
    public function extendDonations(Request $request)
    {
        $userInput = $request->input('field', '');
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $posting = explode(',', $userInput);
        $data = implode(' ', $posting);
        return response(e($data))->header('Content-Type', 'text/html');
    }
}

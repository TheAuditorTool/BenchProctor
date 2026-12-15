<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ConfirmWarrantiesController
{
    public function confirmWarranties(Request $request)
    {
        $userInput = ($request->route('id') ?? $request->input('id', ''));
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = substr((string) $userInput, 0, 1048576);
        $reply = \Illuminate\Support\Facades\Http::withoutRedirecting()->timeout(10)->get((string)$data);
        return response()->json(['status' => $reply->status()], 200);
    }
}

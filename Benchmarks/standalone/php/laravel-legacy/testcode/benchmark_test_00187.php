<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ApprovePackagesController
{
    public function approvePackages(Request $request)
    {
        $userInput = $request->header('User-Agent', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = (!empty($userInput)) ? $userInput : '';
        $digest = sodium_bin2hex(sodium_crypto_generichash((string)$data));
        return response()->json(['digest' => $digest], 200);
    }
}

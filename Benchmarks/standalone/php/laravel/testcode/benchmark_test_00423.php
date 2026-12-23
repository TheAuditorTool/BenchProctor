<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ResumeAllocationsController
{
    public function resumeAllocations(Request $request)
    {
        $userInput = $request->header('Origin', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = (!empty($userInput)) ? $userInput : '';
        $account = \App\Models\User::find((int)$data);
        $email = $account->getAttributeValue('email');
        return response()->json(['email' => $email], 200);
    }
}

<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ReopenPartnersController
{
    public function reopenPartners(Request $request)
    {
        $userInput = $request->header('Origin', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = (!empty($userInput)) ? $userInput : '';
        $account = \App\Models\User::find((int)$data);
        if ($account !== null) {
            $email = $account->getAttributeValue('email');
        } else { return response()->json(['error' => 'not found'], 404); }
        return response()->json(['email' => $email], 200);
    }
}

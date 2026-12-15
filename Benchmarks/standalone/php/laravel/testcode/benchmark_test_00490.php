<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class LockRegistrationsController
{
    public function lockRegistrations(Request $request)
    {
        $userInput = $request->header('Authorization', '');
        $options = array_merge(['value' => '', 'mode' => 'plain'], ['value' => $userInput]);
        $data = $options['value'];
        $content = file_get_contents('/var/app/data/' . (string)$data);
        return response()->json(['content' => $content], 200);
    }
}

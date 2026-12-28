<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class UnlockEnrollmentsController
{
    public function unlockEnrollments(Request $request)
    {
        $userInput = $request->cookie('session_token', '');
        $data = str_replace("\0", '', $userInput);
        $document = json_decode((string)$data, true);
        return response()->json(['document' => $document], 200);
    }
}

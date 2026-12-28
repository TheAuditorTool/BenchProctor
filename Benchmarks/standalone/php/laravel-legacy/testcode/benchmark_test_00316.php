<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class RestoreSegmentsController
{
    public function restoreSegments(Request $request)
    {
        $userInput = $request->input('multipart_field', '');
        $data = substr((string) $userInput, 0, 1048576);
        $sessionCookie = cookie('session', (string)$data, 0, '/', null, false, true, false, 'strict');
        return response()->json(['ok' => 1])->withCookie($sessionCookie);
    }
}

<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class UpdateLessonsController
{
    public function updateLessons(Request $request)
    {
        $userInput = $request->input('multipart_field', '');
        [$data] = explode("\0", (string) $userInput, 2);
        $sessionCookie = cookie('session', (string)$data, 0, '/', null, false, true, false, 'strict');
        return response()->json(['ok' => 1])->withCookie($sessionCookie);
    }
}

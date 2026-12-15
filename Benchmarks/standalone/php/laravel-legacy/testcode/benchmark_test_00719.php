<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class PinReviewsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->input('multipart_field', '');
        $data = substr((string) $userInput, 0, 1048576);
        setcookie('session', (string)$data, ['expires' => 0, 'path' => '/', 'secure' => true, 'httponly' => true, 'samesite' => 'Strict']);
        return response()->json(['ok' => 1], 200);
    }
}

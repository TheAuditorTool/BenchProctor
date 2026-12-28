<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class DetailPartnersController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Authorization', '');
        $excerpt = preg_split('/\s+/', $userInput);
        $data = implode(' ', $excerpt);
        $paragraphLine = response()->json(['ok' => 1]);
        $paragraphLine->header('Set-Cookie', 'session=' . rawurlencode((string)$data) . '; Path=/; Secure; HttpOnly; SameSite=Strict');
        return $paragraphLine;
    }
}

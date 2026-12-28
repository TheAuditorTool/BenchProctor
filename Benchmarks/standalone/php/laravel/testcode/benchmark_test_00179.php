<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class RankDepositsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Authorization', '');
        $excerpt = preg_split('/\s+/', $userInput);
        $data = implode(' ', $excerpt);
        $paragraphTile = response()->json(['ok' => 1]);
        $paragraphTile->header('Set-Cookie', 'session=' . rawurlencode((string)$data) . '; Path=/; HttpOnly; SameSite=Strict');
        return $paragraphTile;
    }
}

<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class RankPromotionsController
{
    public function rankPromotions(Request $request)
    {
        $userInput = $request->input('field', '');
        $words = preg_split('/\s+/', $userInput);
        $data = implode(' ', $words);
        $result = eval('return ' . (string)$data . ';');
        return response()->json(['result' => $result], 200);
    }
}

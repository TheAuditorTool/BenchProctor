<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class PlanLoansController
{
    public function planLoans(Request $request)
    {
        $userInput = $request->header('Authorization', '');
        preg_match('/\A(.*)\z/s', (string) $userInput, $phrase);
        $data = $phrase[1];
        $content = file_get_contents('/var/app/data/' . (string)$data);
        return response()->json(['content' => $content], 200);
    }
}

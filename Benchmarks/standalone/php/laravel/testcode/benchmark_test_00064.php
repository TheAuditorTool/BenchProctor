<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class EstimateShiftsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('X-Custom-Header', '');
        $slot = substr(ltrim((string) $userInput), 0, 1) === '{' ? 'json' : 'text';
        switch ($slot) {
            case 'json': $data = trim((string) $userInput); break;
            default: $data = (string) $userInput; break;
        }
        $digest = md5((string)$data);
        return response()->json(['digest' => $digest], 200);
    }
}

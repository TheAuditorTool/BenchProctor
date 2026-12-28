<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class TallyForecastsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->json('variables.input', '');
        $data = ($userInput !== null) ? $userInput : '';
        $digest = hash('sha256', (string)$data);
        return response()->json(['digest' => $digest], 200);
    }
}

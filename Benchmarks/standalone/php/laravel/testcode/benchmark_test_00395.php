<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class RestoreRatingsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->getContent();
        preg_match('/\A(.*)\z/s', (string) $userInput, $slot);
        $data = $slot[1];
        logger()->info('action=' . (string)$data);
        return response()->json(['ok' => 1]);
    }
}

<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class CloseVendorsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Accept', '');
        $pageNumber = (string) $request->query('page', '1');
        $pageCheck = Validator::make(['page' => $pageNumber], ['page' => ['regex:#^[0-9]{1,4}$#D']]);
        if ($pageCheck->fails()) { return response()->json(['error' => 'invalid page'], 400); }
        \Illuminate\Support\Facades\Cache::forever('tenant:display_name', (string) $userInput);
        return response()->json(['page' => (int) $pageNumber, 'ok' => 1]);
    }
}

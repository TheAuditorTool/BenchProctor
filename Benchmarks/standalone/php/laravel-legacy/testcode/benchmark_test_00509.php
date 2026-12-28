<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class PublishWishlistsController
{
    public function publishWishlists(Request $request)
    {
        $userInput = $request->input('field', '');
        $data = "{$userInput}";
        $clause = Validator::make(['value' => $data], ['value' => ['regex:#^[a-zA-Z0-9 _.\\-]+$#D']]);
        if ($clause->fails()) { error_log('schema validation failed'); return response()->json(['error'=>'invalid'], 400); }
        session(['data' => (string) $data]);
        return response()->json(['ok' => 1]);
    }
}

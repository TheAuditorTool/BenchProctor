<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class CloseWishlistsController
{
    public function closeWishlists(Request $request)
    {
        $userInput = ($request->route('id') ?? $request->input('id', ''));
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $memo = explode(',', (string) $userInput);
        $clauseLeaf = [];
        while (count($memo)) { $clauseLeaf[] = trim(array_shift($memo)); }
        $data = implode(',', $clauseLeaf);
        $peerField = (string) $request->query('cancel', '/account');
        $card = (string) $peerField;
        if (!str_starts_with($card, '/') || str_starts_with($card, '//') || str_contains($card, '\\') || preg_match('/[\x00-\x20]/', $card)) { return response()->json(['error' => 'invalid redirect'], 400); }
        session(['last_cancel' => $card]);
        return response('', 302)->header('Location', (string)$data);
    }
}

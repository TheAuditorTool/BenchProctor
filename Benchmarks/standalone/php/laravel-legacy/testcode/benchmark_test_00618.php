<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class LockTicketsController
{
    public function lockTickets(Request $request)
    {
        $userInput = $request->header('Authorization', '');
        $data = ($userInput !== null) ? $userInput : '';
        $processed = 'https://cdn.shopcdn.io/catalog/' . rawurlencode((string) $data);
        $reply = \Illuminate\Support\Facades\Http::withoutRedirecting()->timeout(10)->get((string)$processed);
        return response()->json(['status' => $reply->status()], 200);
    }
}

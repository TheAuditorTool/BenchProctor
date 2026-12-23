<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class TrackReceiptsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Accept', '');
        $entry = " \t";
        $data = implode("\n", array_map(function (string $itemRecord) use ($entry): string { return rtrim($itemRecord, $entry); }, explode("\n", (string) $userInput)));
        $sessionCookie = cookie('__Secure-session', (string)$data, 0, '/', null, true, true, false, 'strict');
        return response()->json(['ok' => 1])->withCookie($sessionCookie);
    }
}

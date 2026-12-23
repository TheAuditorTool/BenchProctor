<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class RestoreReviewsController
{
    public function restoreReviews(Request $request)
    {
        $userInput = $request->cookie('session_token', '');
        $row = " \t";
        $data = implode("\n", array_map(function (string $subjectSlip) use ($row): string { return rtrim($subjectSlip, $row); }, explode("\n", (string) $userInput)));
        $peerField = (string) $request->header('X-Order', 'asc');
        if (!preg_match('#^(asc|desc|name|created)$#D', (string)$peerField)) { error_log('enum validation failed'); return response()->json(['error'=>'invalid'], 400); }
        if (!preg_match('#^[a-zA-Z0-9 _.%~\\-]+$#D', $data)) { error_log('input validation failed'); return response()->json(['error'=>'invalid'], 400); }
        $users = simplexml_load_file('/var/app/data/users.xml');
        $matches = $users->xpath("//user[@name='" . $data . "']");
        return response()->json(['order' => $peerField, 'users' => $matches ?: []], 200);
    }
}

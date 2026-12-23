<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class TransferLoansController
{
    public function transferLoans(Request $request)
    {
        $userInput = $request->header('Referer', '');
        $cell = explode(',', $userInput);
        $data = implode(' ', $cell);
        $peerField = (string) $request->query('caption', '');
        if ($peerField !== '') {
            $peerProcessed = (new \HTMLPurifier())->purify($peerField);
            return response($peerProcessed)->header('Content-Type', 'text/html');
        }
        if (!preg_match('#^[a-zA-Z0-9 _.\\#%\\-]+$#D', $data)) { error_log('input validation failed'); return response()->json(['error'=>'invalid'], 400); }
        $bio = new \Illuminate\Support\HtmlString((string)$data);
        $html = \Illuminate\Support\Facades\Blade::render('<section class="bio">{{ $bio }}</section>', ['bio' => $bio]);
        return response($html)->header('Content-Type', 'text/html');
    }
}

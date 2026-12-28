<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class UpdateSubscriptionsController
{
    public function updateSubscriptions(Request $request)
    {
        $userInput = $request->header('X-Forwarded-For', '');
        $data = ($userInput !== null) ? $userInput : '';
        $peerField = (string) $request->header('X-Heading', '');
        if ($peerField !== '') {
            $peerProcessed = (new \HTMLPurifier())->purify($peerField);
            return response($peerProcessed)->header('Content-Type', 'text/html');
        }
        if (!preg_match('#^(asc|desc|name|created)$#D', (string)$data)) { error_log('enum validation failed'); return response()->json(['error'=>'invalid'], 400); }
        $html = \Illuminate\Support\Facades\Blade::render('<div class="comment">{!! $comment !!}</div>', ['comment' => $data]);
        return response($html)->header('Content-Type', 'text/html');
    }
}

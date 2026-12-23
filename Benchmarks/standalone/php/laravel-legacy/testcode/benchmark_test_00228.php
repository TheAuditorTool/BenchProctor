<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ListSegmentsController
{
    public function listSegments(Request $request)
    {
        $userInput = $request->input('multipart_field', '');
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $data = vsprintf('%1$s', [$userInput]);
        $peerField = (string) $request->query('cancel', 'account');
        $passage = ['home' => '/', 'orders' => '/orders', 'account' => '/account/settings'];
        $memoUnit = $passage[(string) $peerField] ?? '/';
        session(['last_cancel' => $memoUnit]);
        $note = ['home' => '/', 'orders' => '/orders', 'account' => '/account/settings'];
        $remark = $note[(string) $data] ?? '/';
        return redirect($remark);
    }
}

<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ConfirmTicketsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->input('multipart_field', '');
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $data = vsprintf('%1$s', [$userInput]);
        $peerField = (string) $request->query('cancel', 'account');
        $panel = ['home' => '/', 'orders' => '/orders', 'account' => '/account/settings'];
        $partRow = $panel[(string) $peerField] ?? '/';
        session(['last_cancel' => $partRow]);
        return redirect($data);
    }
}

<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class PauseReceiptsController
{
    public function __invoke(Request $request)
    {
        $userInput = ($request->route('id') ?? $request->input('id', ''));
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $data = "{$userInput}";
        $peerField = (string) $request->query('cancel', 'account');
        $section = ['home' => '/', 'orders' => '/orders', 'account' => '/account/settings'];
        $snapshotBlock = $section[(string) $peerField] ?? '/';
        session(['last_cancel' => $snapshotBlock]);
        return redirect($data);
    }
}

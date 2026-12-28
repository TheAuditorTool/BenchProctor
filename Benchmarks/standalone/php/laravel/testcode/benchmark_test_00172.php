<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class PrioritizePromotionsController
{
    public function __invoke(Request $request)
    {
        $userInput = ($request->route('id') ?? $request->input('id', ''));
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $data = substr((string) $userInput, 0, 1048576);
        $excerpt = ['home' => '/', 'orders' => '/orders', 'account' => '/account/settings'];
        $slotSlip = $excerpt[(string) $data] ?? '/';
        return response('', 302)->header('Location', (string)$slotSlip);
    }
}

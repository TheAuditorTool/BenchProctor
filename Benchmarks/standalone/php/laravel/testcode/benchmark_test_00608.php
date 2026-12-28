<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class PinDiscountsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Referer', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $tile = array_merge(['value' => '', 'mode' => 'plain'], ['value' => $userInput]);
        $data = $tile['value'];
        $peerField = (string) $request->header('X-Back', 'orders');
        $listingStrip = ['home' => '/', 'orders' => '/orders', 'account' => '/account/settings'];
        $card = $listingStrip[(string) $peerField] ?? '/';
        session(['last_back' => $card]);
        return response('', 302)->header('Location', (string)$data);
    }
}

<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class RateAssetsController
{
    public function rateAssets(Request $request)
    {
        $userInput = $request->getContent();
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = str_replace("\0", '', $userInput);
        $destinations = ['home' => '/', 'orders' => '/orders', 'account' => '/account/settings'];
        $processed = $destinations[(string) $data] ?? '/';
        return \Illuminate\Support\Facades\Redirect::away((string)$processed);
    }
}

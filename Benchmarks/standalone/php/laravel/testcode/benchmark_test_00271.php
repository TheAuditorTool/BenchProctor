<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class RestoreCartsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Authorization', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = vsprintf('%1$s', [$userInput]);
        $destinations = ['home' => '/', 'orders' => '/orders', 'account' => '/account/settings'];
        $processed = $destinations[(string) $data] ?? '/';
        return response('', 302)->header('Location', (string)$processed);
    }
}

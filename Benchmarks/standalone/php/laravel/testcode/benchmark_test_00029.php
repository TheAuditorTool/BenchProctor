<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class SummarizeLocationsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->getContent();
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        ['value' => $data] = ['value' => $userInput];
        $peerField = (string) $request->query('next', 'home');
        $strip = ['home' => '/', 'orders' => '/orders', 'account' => '/account/settings'];
        $rowStack = $strip[(string) $peerField] ?? '/';
        session(['last_next' => $rowStack]);
        $section = ['home' => '/', 'orders' => '/orders', 'account' => '/account/settings'];
        $summary = $section[(string) $data] ?? '/';
        return \Illuminate\Support\Facades\Redirect::away((string)$summary);
    }
}

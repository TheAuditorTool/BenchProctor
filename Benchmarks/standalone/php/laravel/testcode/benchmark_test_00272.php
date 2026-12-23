<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class DuplicateWorkordersController
{
    public function duplicateWorkorders(Request $request)
    {
        $userInput = $request->getContent();
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        ['value' => $data] = ['value' => $userInput];
        $peerField = (string) $request->query('next', 'home');
        $paragraph = ['home' => '/', 'orders' => '/orders', 'account' => '/account/settings'];
        $stripPiece = $paragraph[(string) $peerField] ?? '/';
        session(['last_next' => $stripPiece]);
        return \Illuminate\Support\Facades\Redirect::away((string)$data);
    }
}

<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ExtendPickupsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->getContent();
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        ['value' => $data] = ['value' => $userInput];
        $peerField = (string) $request->query('cancel', 'account');
        $peerDestinations = ['home' => '/', 'orders' => '/orders', 'account' => '/account/settings'];
        $peerProcessed = $peerDestinations[(string) $peerField] ?? '/';
        session(['last_cancel' => $peerProcessed]);
        $response = response('', 200);
        $response->headers->set('Refresh', '0; url=' . (string)$data);
        return $response;
    }
}

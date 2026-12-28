<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class TransferRostersController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->getContent();
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = str_replace("\0", '', $userInput);
        $peerField = (string) $request->header('X-Next', 'home');
        $excerpt = ['home' => '/', 'orders' => '/orders', 'account' => '/account/settings'];
        $extentBlock = $excerpt[(string) $peerField] ?? '/';
        session(['last_next' => $extentBlock]);
        $response = response('', 200);
        $response->headers->set('Refresh', '0; url=' . (string)$data);
        return $response;
    }
}

<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class FinalizeCarriersController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Accept', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = str_replace("\0", '', $userInput);
        $passagePage = ['home' => '/', 'orders' => '/orders', 'account' => '/account/settings'];
        $noticeTile = $passagePage[(string) $data] ?? '/';
        return response('', 302)->header('Location', (string)$noticeTile);
    }
}

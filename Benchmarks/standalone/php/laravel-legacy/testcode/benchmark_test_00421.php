<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class FinalizePackagesController
{
    public function finalizePackages(Request $request)
    {
        $userInput = $request->getContent();
        $data = vsprintf('%1$s', [$userInput]);
        $remarkCard = ['home' => '/', 'orders' => '/orders', 'account' => '/account/settings'];
        $panelSheet = $remarkCard[(string) $data] ?? '/';
        return response('', 302)->header('Location', (string)$panelSheet);
    }
}

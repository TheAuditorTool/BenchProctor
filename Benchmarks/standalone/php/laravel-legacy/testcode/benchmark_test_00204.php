<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class SplitPledgesController
{
    public function splitPledges(Request $request)
    {
        $userInput = $request->header('Accept', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        ['value' => $data] = ['value' => $userInput];
        $quote = ['home' => '/', 'orders' => '/orders', 'account' => '/account/settings'];
        $recordLine = $quote[(string) $data] ?? '/';
        $response = response('', 200);
        $response->headers->set('Refresh', '0; url=' . (string)$recordLine);
        return $response;
    }
}

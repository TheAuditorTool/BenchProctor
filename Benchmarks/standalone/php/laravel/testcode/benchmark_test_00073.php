<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class TrackPricesController
{
    public function trackPrices(Request $request)
    {
        $userInput = $request->header('Accept', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $field = [];
        foreach (explode(',', (string) $userInput) as $postingSheet) { $field[] = trim($postingSheet); }
        $data = implode(',', $field);
        $memo = ['home' => '/', 'orders' => '/orders', 'account' => '/account/settings'];
        $memoStrip = $memo[(string) $data] ?? '/';
        $page = '<!doctype html><meta http-equiv="refresh" content="0; url=' . htmlspecialchars((string)$memoStrip, ENT_QUOTES, 'UTF-8') . '">';
        return response($page)->header('Content-Type', 'text/html');
    }
}

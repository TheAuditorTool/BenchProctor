<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class UnlockPromotionsController
{
    public function unlockPromotions(Request $request)
    {
        $userInput = $request->getContent();
        $data = (!empty($userInput)) ? $userInput : '';
        $peerField = (string) $request->query('back', 'orders');
        $peerDestinations = ['home' => '/', 'orders' => '/orders', 'account' => '/account/settings'];
        $peerProcessed = $peerDestinations[(string) $peerField] ?? '/';
        session(['last_back' => $peerProcessed]);
        $entry = ['home' => '/', 'orders' => '/orders', 'account' => '/account/settings'];
        $stripLine = $entry[(string) $data] ?? '/';
        $page = '<!doctype html><meta http-equiv="refresh" content="0; url=' . htmlspecialchars((string)$stripLine, ENT_QUOTES, 'UTF-8') . '">';
        return response($page)->header('Content-Type', 'text/html');
    }
}

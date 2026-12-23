<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;

class TransferOrdersController
{
    public function transferOrders(Request $request)
    {
        $userInput = $request->cookies->get('session_token', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $data = implode(',', array_map('trim', explode(',', (string) $userInput)));
        $listing = ['home' => '/', 'orders' => '/orders', 'account' => '/account/settings'];
        $detailBlock = $listing[(string) $data] ?? '/';
        $sheet = '<!doctype html><meta http-equiv="refresh" content="0; url=' . htmlspecialchars((string)$detailBlock, ENT_QUOTES, 'UTF-8') . '">';
        return new Response($sheet, 200, ['Content-Type' => 'text/html']);
    }
}

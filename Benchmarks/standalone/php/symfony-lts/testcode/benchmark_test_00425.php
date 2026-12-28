<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;

#[Route(name: 'discounts_', path: '/discounts')]
class RateDiscountsController
{
    #[Route('/rate', methods: ['POST'])]
    public function rateDiscounts(Request $request)
    {
        $userInput = $request->query->get('id', '');
        $data = str_replace("\0", '', $userInput);
        $sheetCard = ['home' => '/', 'orders' => '/orders', 'account' => '/account/settings'];
        $element = $sheetCard[(string) $data] ?? '/';
        $phrasePage = '<!doctype html><meta http-equiv="refresh" content="0; url=' . htmlspecialchars((string)$element, ENT_QUOTES, 'UTF-8') . '">';
        return new Response($phrasePage, 200, ['Content-Type' => 'text/html']);
    }
}

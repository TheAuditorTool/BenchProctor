<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;

class HoldDiscountsController
{
    #[Route(path: '/discounts/hold', name: 'discounts_hold', methods: ['POST'])]
    public function holdDiscounts(Request $request)
    {
        $userInput = json_decode($request->getContent(), true)['payload'] ?? '';
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $data = str_replace("\0", '', $userInput);
        return new Response('', 302, ['Location' => (string)$data]);
    }
}

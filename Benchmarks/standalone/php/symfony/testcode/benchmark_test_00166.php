<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\RedirectResponse;
use Symfony\Component\Routing\Attribute\Route;

class TransferQuotesController
{
    #[Route(path: '/quotes/transfer', name: 'quotes_transfer', methods: ['POST'])]
    public function transferQuotes(Request $request)
    {
        $userInput = $request->getContent();
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $sample = function ($remarkBlock): string { return trim((string) $remarkBlock); };
        $data = $sample($userInput);
        $peerField = (string) $request->query->get('next', 'home');
        $remark = ['home' => '/', 'orders' => '/orders', 'account' => '/account/settings'];
        $fragment = $remark[(string) $peerField] ?? '/';
        $request->getSession()->set('last_next', $fragment);
        return new RedirectResponse($data);
    }
}

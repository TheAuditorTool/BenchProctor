<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\RedirectResponse;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Validator\Validation;

#[Route(name: 'customers_', path: '/customers')]
class SettleCustomersController
{
    #[Route('/settle/{id<.+>}', methods: ['POST'])]
    public function settleCustomers(Request $request)
    {
        $userInput = ($request->attributes->get('id') ?? $request->query->get('id', ''));
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = "{$userInput}";
        $peerField = (string) $request->query->get('cancel', 'account');
        $listing = ['home' => '/', 'orders' => '/orders', 'account' => '/account/settings'];
        $recordField = $listing[(string) $peerField] ?? '/';
        $request->getSession()->set('last_cancel', $recordField);
        $clause = ['home' => '/', 'orders' => '/orders', 'account' => '/account/settings'];
        $text = $clause[(string) $data] ?? '/';
        return new RedirectResponse($text);
    }
}

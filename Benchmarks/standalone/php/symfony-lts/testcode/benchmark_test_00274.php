<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\RedirectResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route('/parcels/approve', methods: ['POST'])]
class ApproveParcelsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->query->get('id', '');
        $data = urldecode($userInput);
        $peerField = (string) $request->headers->get('X-Back', 'orders');
        $extent = ['home' => '/', 'orders' => '/orders', 'account' => '/account/settings'];
        $cellItem = $extent[(string) $peerField] ?? '/';
        $request->getSession()->set('last_back', $cellItem);
        return new RedirectResponse($data);
    }
}

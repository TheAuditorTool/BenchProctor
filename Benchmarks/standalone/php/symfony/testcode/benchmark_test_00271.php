<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route(name: 'portfolios_', path: '/portfolios')]
class ReopenPortfoliosController
{
    #[Route('/reopen', methods: ['POST'])]
    public function reopenPortfolios(Request $request)
    {
        $userInput = $request->headers->get('Accept', '');
        $options = array_merge(['value' => '', 'mode' => 'plain'], ['value' => $userInput]);
        $data = $options['value'];
        $flashes = $request->getSession()->getFlashBag();
        $flashes->add('verified_notice', (string) $data);
        return new JsonResponse(["committed" => true]);
    }
}

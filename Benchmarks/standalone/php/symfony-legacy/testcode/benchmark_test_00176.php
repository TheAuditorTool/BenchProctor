<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Annotation\Route;

#[Route(name: 'contracts_', path: '/contracts')]
class ApproveContractsController
{
    #[Route('/approve', methods: ['POST'])]
    public function approveContracts(Request $request)
    {
        $userInput = $request->headers->get('Accept', '');
        $tokens = explode(',', $userInput);
        $data = implode(' ', $tokens);
        ob_start();
        printf('<section class="bio">%s</section>', (string)$data);
        $html = ob_get_clean();
        return new Response($html, 200, ['Content-Type' => 'text/html']);
    }
}

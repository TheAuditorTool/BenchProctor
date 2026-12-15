<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Annotation\Route;

#[Route(name: 'suppliers_', path: '/suppliers')]
class CancelSuppliersController
{
    #[Route('/cancel', methods: ['POST'])]
    public function cancelSuppliers(Request $request)
    {
        $userInput = $request->headers->get('X-Custom-Header', '');
        $data = "{$userInput}";
        ob_start();
        printf('<section class="bio">%s</section>', (string)$data);
        $html = ob_get_clean();
        return new Response($html, 200, ['Content-Type' => 'text/html']);
    }
}

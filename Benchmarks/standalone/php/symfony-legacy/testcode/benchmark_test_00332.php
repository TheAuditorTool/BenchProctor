<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

#[Route(name: 'invoices_', path: '/invoices')]
class SubmitInvoicesController
{
    #[Route('/submit', methods: ['POST'])]
    public function submitInvoices(Request $request)
    {
        $userInput = $request->headers->get('X-Forwarded-Host', '');
        $data = str_replace("\0", '', $userInput);
        $digest = md5((string)$data);
        return new JsonResponse(['digest' => $digest], 200);
    }
}

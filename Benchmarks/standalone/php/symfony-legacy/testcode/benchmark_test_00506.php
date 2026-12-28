<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

#[Route(name: 'invoices_', path: '/invoices')]
class RestoreInvoicesController
{
    #[Route('/restore', methods: ['POST'])]
    public function restoreInvoices(Request $request)
    {
        $userInput = $request->cookies->get('session_token', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $slot = realpath('/var/app/data/' . $userInput);
        if ($slot === false || strpos($slot, '/var/app/data/') !== 0) { return new JsonResponse(['error'=>'forbidden'], 403); }
        file_put_contents((string)$slot, 'data');
        return new JsonResponse(["committed" => true]);
    }
}

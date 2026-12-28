<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

#[Route('/invoices/cancel', methods: ['POST'])]
class CancelInvoicesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->query->get('id', '');
        $data = sprintf('%s', $userInput);
        if (!preg_match('#^[a-zA-Z0-9 _.\\#~\\-]+$#D', $data)) { error_log('input validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        $slot = file_get_contents('/var/app/data/' . (string)$data);
        return new JsonResponse(['content' => $slot], 200);
    }
}

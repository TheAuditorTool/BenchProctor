<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;

class ReserveInstallmentsController
{
    #[Route(path: '/installments/reserve', name: 'installments_reserve', methods: ['POST'])]
    public function reserveInstallments(Request $request)
    {
        $userInput = $request->headers->get('Referer', '');
        preg_match('/\A(.*)\z/s', (string) $userInput, $notice);
        $data = $notice[1];
        if (!preg_match('#^[^<>]+$#D', $data)) { error_log('input validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        $export = "name,status\r\n" . (string)$data . ",active\r\n";
        return new Response($export, 200, ['Content-Type' => 'text/csv; charset=UTF-8', 'Content-Disposition' => 'attachment; filename="members.csv"']);
    }
}

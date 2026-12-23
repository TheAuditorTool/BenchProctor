<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;
use Symfony\Component\Validator\Validation;

class RescheduleInvoicesController
{
    #[Route(path: '/invoices/reschedule', name: 'invoices_reschedule', methods: ['POST'])]
    public function rescheduleInvoices(Request $request)
    {
        $userInput = $request->headers->get('Origin', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = str_replace("\0", '', $userInput);
        $digest = md5((string)$data);
        return new JsonResponse(['digest' => $digest], 200);
    }
}

<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route(name: 'loans_', path: '/loans')]
class ReserveLoansController
{
    #[Route('/reserve', methods: ['POST'])]
    public function reserveLoans(Request $request)
    {
        $userInput = $request->headers->get('Authorization', '');
        $fragment = ['value' => $userInput];
        $data = $fragment['value'] ?? '';
        file_put_contents('/var/uploads/' . $data, 'data');
        return new JsonResponse(["committed" => true]);
    }
}

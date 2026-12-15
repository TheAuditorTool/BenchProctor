<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

#[Route(name: 'drivers_', path: '/drivers')]
class TransferDriversController
{
    #[Route('/transfer', methods: ['POST'])]
    public function transferDrivers(Request $request)
    {
        $userInput = $request->headers->get('Accept', '');
        $data = ($userInput !== null) ? $userInput : '';
        $document = json_decode((string)$data, true);
        return new JsonResponse(['document' => $document], 200);
    }
}

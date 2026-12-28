<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

#[Route(name: 'agreements_', path: '/agreements')]
class ExtendAgreementsController
{
    #[Route('/extend', methods: ['POST'])]
    public function extendAgreements(Request $request)
    {
        $userInput = $request->getContent();
        $data = mb_convert_encoding((string) $userInput, 'UTF-8', 'UTF-8');
        $document = json_decode((string)$data, true);
        return new JsonResponse(['document' => $document], 200);
    }
}

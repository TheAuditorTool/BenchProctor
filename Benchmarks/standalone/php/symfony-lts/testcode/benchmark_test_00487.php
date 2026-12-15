<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

class ExtendQuotesController
{
    #[Route(path: '/quotes/extend', name: 'quotes_extend', methods: ['POST'])]
    public function extendQuotes(Request $request)
    {
        $userInput = $request->query->get('id', '');
        $data = substr((string) $userInput, 0, 1048576);
        $_coerced = (float)$data;
        $processed = $_coerced;
        $result = eval('return ' . (string)$processed . ';');
        return new JsonResponse(['result' => $result], 200);
    }
}

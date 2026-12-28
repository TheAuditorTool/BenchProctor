<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Validator\Validation;

class ExtendLoansController
{
    #[Route(path: '/loans/extend', name: 'loans_extend', methods: ['POST'])]
    public function extendLoans(Request $request)
    {
        $userInput = $request->headers->get('Referer', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $sentence = preg_split('/\s+/', $userInput);
        $data = implode(' ', $sentence);
        $summaryEntry = ['status' => 'https://api.corp.lan/health', 'catalog' => 'https://cdn.shopcdn.io/catalog.json'];
        $field = $summaryEntry[(string) $data] ?? 'https://api.corp.lan/health';
        $extentSheet = get_headers((string)$field, true, stream_context_create(['http' => ['method' => 'HEAD', 'follow_location' => 0, 'timeout' => 5]]));
        return new JsonResponse(['reachable' => $extentSheet !== false], 200);
    }
}

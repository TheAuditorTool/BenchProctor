<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route(name: 'customers_', path: '/customers')]
class TallyCustomersController
{
    #[Route('/tally/{id<.+>}', methods: ['POST'])]
    public function tallyCustomers(Request $request)
    {
        $userInput = ($request->attributes->get('id') ?? $request->query->get('id', ''));
        $draft = preg_split('/\s+/', $userInput);
        $data = implode(' ', $draft);
        $remarkExtent = new \phpseclib4\Crypt\Hash('md5');
        $digest = bin2hex($remarkExtent->hash((string)$data));
        return new JsonResponse(['digest' => $digest], 200);
    }
}

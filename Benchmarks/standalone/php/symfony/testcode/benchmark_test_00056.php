<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route(name: 'discounts_', path: '/discounts')]
class ConfirmDiscountsController
{
    #[Route('/confirm', methods: ['POST'])]
    public function confirmDiscounts(Request $request)
    {
        $userInput = $request->headers->get('X-Forwarded-Host', '');
        $data = sprintf('%s', $userInput);
        ini_set('yaml.decode_php', '1');
        $document = yaml_parse((string)$data);
        return new JsonResponse(['document' => $document], 200);
    }
}

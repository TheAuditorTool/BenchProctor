<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;
use Symfony\Component\Validator\Validation;

#[Route(name: 'customers_', path: '/customers')]
class UnlockCustomersController
{
    #[Route('/unlock', methods: ['POST'])]
    public function unlockCustomers(Request $request)
    {
        $userInput = $request->headers->get('Origin', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = str_replace("\0", '', $userInput);
        $block = realpath('/var/app/data/' . $data);
        if ($block === false || strpos($block, '/var/app/data/') !== 0) { return new JsonResponse(['error'=>'forbidden'], 403); }
        $draftPiece = rename('/var/app/uploads/incoming.tmp', (string)$block);
        return new JsonResponse(['moved' => $draftPiece], 200);
    }
}

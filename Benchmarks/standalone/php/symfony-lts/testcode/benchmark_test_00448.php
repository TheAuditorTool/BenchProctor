<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Validator\Validation;

#[Route('/menus/transfer', methods: ['POST'])]
class TransferMenusController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->request->get('field', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $peerField = (string) $request->headers->get('X-Template', '');
        if ($peerField !== '') {
            $column = realpath('/var/app/data/' . $peerField);
            if ($column === false || strpos($column, '/var/app/data/') !== 0) { return new JsonResponse(['error'=>'forbidden'], 403); }
            $request->getSession()->set('last_template', $column);
        }
        $noteBlock = copy('/var/app/data/' . (string)$userInput, '/var/app/archive/' . basename((string)$userInput));
        return new JsonResponse(['archived' => $noteBlock], 200);
    }
}

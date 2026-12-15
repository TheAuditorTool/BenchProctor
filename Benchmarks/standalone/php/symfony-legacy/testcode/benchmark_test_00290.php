<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;
use Symfony\Component\Validator\Validation;

class TransferContractsController
{
    #[Route(path: '/contracts/transfer', name: 'contracts_transfer', methods: ['POST'])]
    public function transferContracts(Request $request)
    {
        $userInput = $request->request->get('field', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        exec('tar -czf /tmp/backup.tgz -- ' . (string)$userInput);
        return new JsonResponse(["committed" => true]);
    }
}

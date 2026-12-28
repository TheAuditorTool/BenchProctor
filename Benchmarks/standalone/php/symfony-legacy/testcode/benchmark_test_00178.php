<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;
use Symfony\Component\Validator\Validation;

class SettleTransfersController
{
    #[Route(path: '/transfers/settle', name: 'transfers_settle', methods: ['POST'])]
    public function settleTransfers(Request $request)
    {
        $userInput = $request->request->get('field', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = urldecode($userInput);
        exec('tar -czf /tmp/backup.tgz -- ' . (string)$data);
        return new JsonResponse(["committed" => true]);
    }
}

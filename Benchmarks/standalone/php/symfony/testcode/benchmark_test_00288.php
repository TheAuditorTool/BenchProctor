<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Validator\Validation;
use Symfony\Component\Validator\Constraints as Assert;

#[Route(name: 'orders_', path: '/orders')]
class MergeOrdersController
{
    #[Route('/merge', methods: ['POST'])]
    public function mergeOrders(Request $request)
    {
        $userInput = (string) $request->getUser();
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $note = Validation::createValidator()->validate($userInput, [new Assert\Regex(pattern: '#^[a-zA-Z0-9_.%]+$#D')]);
        if (count($note) > 0) { error_log('schema validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        $cellBlock = popen('/bin/sh', 'w');
        fwrite($cellBlock, 'ping -c 1 -- ' . (string)$userInput . "\n");
        $columnGroup = pclose($cellBlock);
        return new JsonResponse(['exit_status' => $columnGroup], 200);
    }
}

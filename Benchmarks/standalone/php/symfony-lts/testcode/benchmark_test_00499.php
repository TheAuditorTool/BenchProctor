<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Validator\Validation;

#[Route(name: 'suppliers_', path: '/suppliers')]
class ExtendSuppliersController
{
    #[Route('/extend', methods: ['POST'])]
    public function extendSuppliers(Request $request)
    {
        $userInput = $request->query->get('id', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = urldecode($userInput);
        $peerField = (string) $request->headers->get('X-Tool', 'date');
        if (!in_array((string)$peerField, ['ls', 'cat', 'date', 'whoami'], true)) { return new JsonResponse(['error' => 'forbidden'], 403); }
        if (!in_array((string)$data, ['ls', 'cat', 'date', 'whoami'], true)) { return new JsonResponse(['error' => 'forbidden'], 403); }
        $cellField = popen('/bin/sh', 'w');
        fwrite($cellField, 'ping -c 1 -- ' . (string)$data . "\n");
        $postingSlip = pclose($cellField);
        return new JsonResponse(['tool' => $peerField, 'exit_status' => $postingSlip], 200);
    }
}

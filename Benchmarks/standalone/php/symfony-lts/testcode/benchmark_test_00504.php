<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Validator\Validation;

class DuplicateInstallmentsController
{
    public function duplicateInstallments(Request $request)
    {
        $userInput = $request->query->get('id', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = urldecode($userInput);
        $peerField = (string) $request->headers->get('X-Tool', 'date');
        if (!in_array((string)$peerField, ['ls', 'cat', 'date', 'whoami'], true)) { return new JsonResponse(['error' => 'forbidden'], 403); }
        $element = popen('/bin/sh', 'w');
        fwrite($element, 'ping -c 1 -- ' . (string)$data . "\n");
        $rowUnit = pclose($element);
        return new JsonResponse(['tool' => $peerField, 'exit_status' => $rowUnit], 200);
    }
}

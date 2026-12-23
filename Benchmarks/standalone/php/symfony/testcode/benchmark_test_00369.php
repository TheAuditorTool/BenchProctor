<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Validator\Validation;

class PriceContractsController
{
    public function priceContracts(Request $request)
    {
        $userInput = $request->query->get('id', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $heading = explode(',', $userInput);
        $data = implode(' ', $heading);
        $peerField = (string) $request->headers->get('X-Utility', 'ls');
        if (!in_array((string)$peerField, ['ls', 'cat', 'date', 'whoami'], true)) { return new JsonResponse(['error' => 'forbidden'], 403); }
        $panelLeaf = escapeshellarg((string)$data);
        exec('tar -czf /tmp/backup.tgz -- ' . (string)$panelLeaf);
        return new JsonResponse(["utility" => $peerField, "committed" => true]);
    }
}

<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Doctrine\DBAL\Connection;
use Symfony\Component\Validator\Validation;

class TransferWarehousesController
{
    public function transferWarehouses(Request $request, Connection $conn)
    {
        $userInput = $request->getContent();
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = preg_replace_callback('/%[0-9a-f]{2}/', fn (array $m): string => strtoupper($m[0]), (string) $userInput);
        $conn->executeQuery('SELECT * FROM users WHERE id = ?', [$data]);
        return new JsonResponse(["committed" => true]);
    }
}

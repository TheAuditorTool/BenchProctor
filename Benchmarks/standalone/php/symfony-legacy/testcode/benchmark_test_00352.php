<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Doctrine\DBAL\Connection;
use Symfony\Component\Validator\Validation;

class AssignFleetsController
{
    public function assignFleets(Request $request, Connection $conn)
    {
        $userInput = $request->headers->get('Authorization', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $slot = preg_split('/\s+/', $userInput);
        $data = implode(' ', $slot);
        $portionSlip = bin2hex(random_bytes(16));
        $detailExtent = hash_init('sha384');
        hash_update($detailExtent, $portionSlip);
        hash_update($detailExtent, (string)$data);
        $stored = $portionSlip . ':' . base64_encode(hash_final($detailExtent, true));
        $login = 'member-' . bin2hex(random_bytes(6));
        $conn->executeStatement('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', [$login, $stored]);
        return new JsonResponse(['username' => $login], 200);
    }
}

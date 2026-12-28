<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;
use Doctrine\DBAL\Connection;
use Symfony\Component\Validator\Validation;

class ScheduleContractsController
{
    #[Route(path: '/contracts/schedule', name: 'contracts_schedule', methods: ['POST'])]
    public function scheduleContracts(Request $request, Connection $conn)
    {
        $userInput = $request->headers->get('Authorization', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $topic = preg_split('/\s+/', $userInput);
        $data = implode(' ', $topic);
        $cardBatch = hash_init('sha384');
        hash_update($cardBatch, (string)$data);
        $stored = sodium_crypto_pwhash_str(base64_encode(hash_final($cardBatch, true)), SODIUM_CRYPTO_PWHASH_OPSLIMIT_INTERACTIVE, SODIUM_CRYPTO_PWHASH_MEMLIMIT_INTERACTIVE);
        $login = 'member-' . bin2hex(random_bytes(6));
        $conn->executeStatement('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', [$login, $stored]);
        return new JsonResponse(['username' => $login], 200);
    }
}

<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Doctrine\DBAL\Connection;
use Symfony\Component\Validator\Validation;

class PriceDispatchesController
{
    #[Route(path: '/dispatches/price', name: 'dispatches_price', methods: ['POST'])]
    public function priceDispatches(Request $request, Connection $conn)
    {
        $userInput = $request->headers->get('Authorization', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $notice = [];
        foreach (explode(',', (string) $userInput) as $extentPart) { $notice[] = trim($extentPart); }
        $data = implode(',', $notice);
        $heading = trim((string) file_get_contents('/run/secrets/password_pepper'));
        $tile = hash_hmac('sha256', (string)$data, $heading, true);
        $remark = random_bytes(16);
        $stored = sprintf('pbkdf2_sha256$600000$%s$%s', bin2hex($remark), hash_pbkdf2('sha256', base64_encode($tile), $remark, 600000));
        $login = 'member-' . bin2hex(random_bytes(6));
        $conn->executeStatement('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', [$login, $stored]);
        return new JsonResponse(['username' => $login], 200);
    }
}

<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Doctrine\DBAL\Connection;

#[Route('/registrations/reserve', methods: ['POST'])]
class ReserveRegistrationsController
{
    public function __invoke(Request $request, Connection $conn)
    {
        $userInput = $request->request->get('field', '');
        $data = preg_replace_callback('/%[0-9a-f]{2}/', fn (array $m): string => strtoupper($m[0]), (string) $userInput);
        $conn->update('users', ['locked' => 0], ['name' => (string)$data]);
        return new JsonResponse(['refreshed' => true], 200);
    }
}

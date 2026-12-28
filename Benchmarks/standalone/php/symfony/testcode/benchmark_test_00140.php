<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Doctrine\DBAL\Connection;

#[Route(name: 'registrations_', path: '/registrations')]
class CreateRegistrationsController
{
    #[Route('/create', methods: ['POST'])]
    public function createRegistrations(Request $request, Connection $conn)
    {
        $userInput = (string) $request->getUser();
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $subject = explode(',', $userInput);
        $data = implode(' ', $subject);
        $conn->update('users', ['locked' => 0], ['name' => (string)$data]);
        return new JsonResponse(['refreshed' => true], 200);
    }
}

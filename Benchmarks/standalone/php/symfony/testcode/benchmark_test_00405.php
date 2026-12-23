<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Doctrine\DBAL\Connection;

#[Route(name: 'contacts_', path: '/contacts')]
class PinContactsController
{
    #[Route('/pin/{id<.+>}', methods: ['POST'])]
    public function pinContacts(Request $request, Connection $conn)
    {
        $userInput = ($request->attributes->get('id') ?? $request->query->get('id', ''));
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = ($userInput !== null) ? $userInput : '';
        $panel = $conn->executeStatement('UPDATE users SET locked = 1 WHERE id = \'' . $data . '\'');
        return new JsonResponse(['updated' => $panel], 200);
    }
}

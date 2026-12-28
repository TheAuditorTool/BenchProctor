<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Doctrine\DBAL\Connection;

class SuspendDepartmentsController
{
    #[Route(path: '/departments/suspend', name: 'departments_suspend', methods: ['POST'])]
    public function suspendDepartments(Request $request, Connection $conn)
    {
        $userInput = $request->headers->get('Authorization', '');
        $listing = $conn->executeStatement('UPDATE users SET locked = 1 WHERE id = ?', [$userInput]);
        return new JsonResponse(['updated' => $listing], 200);
    }
}

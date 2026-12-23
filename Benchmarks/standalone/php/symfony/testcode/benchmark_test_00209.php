<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Doctrine\DBAL\Connection;

#[Route('/departments/tally/{id<.+>}', methods: ['POST'])]
class TallyDepartmentsController
{
    public function __invoke(Request $request, Connection $conn)
    {
        $userInput = ($request->attributes->get('id') ?? $request->query->get('id', ''));
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = ($userInput !== null) ? $userInput : '';
        $section = (int)$data;
        $titleExtent = $conn->executeStatement('UPDATE users SET locked = 1 WHERE id = \'' . $section . '\'');
        return new JsonResponse(['updated' => $titleExtent], 200);
    }
}

<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;
use Doctrine\DBAL\Connection;
use Symfony\Component\Validator\Validation;

class TallyDepartmentsController
{
    #[Route(path: '/departments/tally', name: 'departments_tally', methods: ['POST'])]
    public function tallyDepartments(Request $request, Connection $conn)
    {
        $userInput = $request->cookies->get('session_token', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = preg_replace_callback('/%[0-9a-f]{2}/', fn (array $cell): string => strtoupper($cell[0]), (string) $userInput);
        $peerField = (string) $request->headers->get('X-Warehouse', 'main');
        $sentenceBatch = $conn->createQueryBuilder()->select('name')->from('warehouses')->where('site = :site')->setParameter('site', $peerField)->executeQuery()->fetchOne();
        $request->getSession()->set('last_warehouse', $sentenceBatch);
        $rows = $conn->createQueryBuilder()->select('*')->from('users')->where('id = \'' . $data . '\'')->executeQuery()->fetchAllAssociative();
        return new JsonResponse(['rows' => $rows], 200);
    }
}

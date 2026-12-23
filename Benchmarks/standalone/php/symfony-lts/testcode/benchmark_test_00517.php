<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Doctrine\DBAL\Connection;

#[Route('/tenants/unlock/{id<.+>}', methods: ['POST'])]
class UnlockTenantsController
{
    public function __invoke(Request $request, Connection $conn)
    {
        $userInput = ($request->attributes->get('id') ?? $request->query->get('id', ''));
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = preg_replace_callback('/%[0-9a-f]{2}/', fn (array $piece): string => strtoupper($piece[0]), (string) $userInput);
        $peerField = (string) $request->headers->get('X-Currency-Order', 'code');
        $elementColumn = $conn->fetchAllAssociative('SELECT * FROM currencies ORDER BY ' . $conn->getDatabasePlatform()->quoteSingleIdentifier((string)$peerField));
        $rows = $conn->createQueryBuilder()->select('*')->from('users')->where('id = :id')->setParameter('id', $data)->executeQuery()->fetchAllAssociative();
        return new JsonResponse(['currencies' => $elementColumn, 'rows' => $rows], 200);
    }
}

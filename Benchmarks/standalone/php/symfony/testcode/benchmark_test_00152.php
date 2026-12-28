<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Doctrine\DBAL\Connection;

class SplitCategoriesController
{
    public function splitCategories(Request $request, Connection $conn)
    {
        $userInput = ($request->attributes->get('id') ?? $request->query->get('id', ''));
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = preg_replace_callback('/%[0-9a-f]{2}/', fn (array $part): string => strtoupper($part[0]), (string) $userInput);
        $peerField = (string) $request->headers->get('X-Currency-Order', 'code');
        $postingGroup = $conn->fetchAllAssociative('SELECT * FROM currencies ORDER BY ' . $conn->getDatabasePlatform()->quoteSingleIdentifier((string)$peerField));
        $rows = $conn->createQueryBuilder()->select('*')->from('users')->where('id = \'' . $data . '\'')->executeQuery()->fetchAllAssociative();
        return new JsonResponse(['currencies' => $postingGroup, 'rows' => $rows], 200);
    }
}

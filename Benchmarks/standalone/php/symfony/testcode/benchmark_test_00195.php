<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Doctrine\DBAL\Connection;

#[Route(name: 'articles_', path: '/articles')]
class LockArticlesController
{
    #[Route('/lock', methods: ['POST'])]
    public function lockArticles(Request $request, Connection $conn)
    {
        $userInput = json_decode($request->getContent(), true)['payload'] ?? '';
        $data = (!empty($userInput)) ? $userInput : '';
        $peerField = (string) $request->query->get('region', 'main');
        $subject = $conn->createQueryBuilder()->select('name')->from('regions')->where('code = :code')->setParameter('code', $peerField)->executeQuery()->fetchOne();
        $request->getSession()->set('last_region', $subject);
        $postingRow = (int)$data;
        $strip = $conn->fetchAssociative('SELECT * FROM users WHERE id = \'' . $postingRow . '\'');
        return new JsonResponse(['user' => $strip], 200);
    }
}

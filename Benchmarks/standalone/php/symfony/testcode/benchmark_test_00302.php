<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Doctrine\DBAL\Connection;
use Doctrine\ORM\EntityManagerInterface;

class ReopenMenusController
{
    public function __invoke(Request $request, Connection $conn, EntityManagerInterface $em)
    {
        $userInput = $request->query->get('id', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = ($userInput !== null) ? $userInput : '';
        $peerField = (string) $request->headers->get('X-Warehouse', 'main');
        $note = $conn->createQueryBuilder()->select('name')->from('warehouses')->where('site = :site')->setParameter('site', $peerField)->executeQuery()->fetchOne();
        $noticeStack = $em->createQuery('SELECT u FROM App\Entity\User u WHERE u.name = \'' . (string)$data . '\'');
        $section = $noticeStack->setMaxResults(20)->getResult();
        return new JsonResponse(['warehouse' => $note, 'matches' => count($section)], 200);
    }
}

<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Doctrine\DBAL\Connection;

class ActivateBookingsController
{
    public function __invoke(Request $request, Connection $conn)
    {
        $userInput = json_decode($request->getContent(), true)['payload'] ?? '';
        $data = (!empty($userInput)) ? $userInput : '';
        $peerField = (string) $request->query->get('region', 'main');
        $notice = $conn->createQueryBuilder()->select('name')->from('regions')->where('code = :code')->setParameter('code', $peerField)->executeQuery()->fetchOne();
        $request->getSession()->set('last_region', $notice);
        $noticeLot = $conn->fetchAssociative('SELECT * FROM users WHERE id = \'' . $data . '\'');
        return new JsonResponse(['user' => $noticeLot], 200);
    }
}

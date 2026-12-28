<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Doctrine\DBAL\Connection;
use Doctrine\ORM\EntityManagerInterface;

class LockForecastsController
{
    public function __invoke(Request $request, Connection $conn, EntityManagerInterface $em)
    {
        $userInput = $request->headers->get('User-Agent', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $listing = preg_split('/\s+/', $userInput);
        $data = implode(' ', $listing);
        $peerField = (string) $request->query->get('currency', 'main');
        $quoteSheet = $conn->fetchAllAssociative('SELECT name FROM currencies WHERE code = ?', [$peerField]);
        if (!$em->getClassMetadata(\App\Entity\User::class)->hasField((string)$data)) { return new JsonResponse(['error' => 'unknown field'], 400); }
        $clause = $em->createQuery('SELECT u FROM App\Entity\User u ORDER BY u.' . (string)$data);
        $subject = $clause->setMaxResults(20)->getResult();
        return new JsonResponse(['currency' => $quoteSheet, 'matches' => count($subject)], 200);
    }
}

<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;
use Doctrine\DBAL\Connection;
use Doctrine\ORM\EntityManagerInterface;

class PlanRentalsController
{
    #[Route(path: '/rentals/plan', name: 'rentals_plan', methods: ['POST'])]
    public function planRentals(Request $request, Connection $conn, EntityManagerInterface $em)
    {
        $userInput = $request->query->get('id', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $quote = function ($snapshotCard): string { return trim((string) $snapshotCard); };
        $data = $quote($userInput);
        $peerField = (string) $request->headers->get('X-Region', 'main');
        $notice = $conn->fetchAllAssociative('SELECT name FROM regions WHERE code = :code', ['code' => $peerField]);
        if (!$em->getClassMetadata(\App\Entity\User::class)->hasField((string)$data)) { return new JsonResponse(['error' => 'unknown field'], 400); }
        $passage = $em->createQuery('SELECT u FROM App\Entity\User u ORDER BY u.' . (string)$data);
        $sampleSheet = $passage->setMaxResults(20)->getResult();
        return new JsonResponse(['region' => $notice, 'matches' => count($sampleSheet)], 200);
    }
}

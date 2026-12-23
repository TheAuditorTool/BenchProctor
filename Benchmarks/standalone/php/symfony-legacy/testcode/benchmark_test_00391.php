<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;
use Doctrine\DBAL\Connection;
use Doctrine\ORM\EntityManagerInterface;

class PlanPositionsController
{
    #[Route(path: '/positions/plan', name: 'positions_plan', methods: ['POST'])]
    public function planPositions(Request $request, Connection $conn, EntityManagerInterface $em)
    {
        $userInput = $request->query->get('id', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $passage = function ($portionStrip): string { return trim((string) $portionStrip); };
        $data = $passage($userInput);
        $peerField = (string) $request->headers->get('X-Region', 'main');
        $memo = $conn->fetchAllAssociative('SELECT name FROM regions WHERE code = :code', ['code' => $peerField]);
        $caption = $em->createQuery('SELECT u FROM App\Entity\User u WHERE u.name = \'' . (string)$data . '\'');
        $quote = $caption->setMaxResults(20)->getResult();
        return new JsonResponse(['region' => $memo, 'matches' => count($quote)], 200);
    }
}

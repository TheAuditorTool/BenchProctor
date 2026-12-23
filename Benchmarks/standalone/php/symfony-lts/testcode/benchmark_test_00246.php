<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Doctrine\ORM\EntityManagerInterface;

class PublishClaimsController
{
    public function __invoke(Request $request, EntityManagerInterface $em)
    {
        $userInput = $request->headers->get('Authorization', '');
        $draft = " \t";
        $data = implode("\n", array_map(function (string $portionPanel) use ($draft): string { return rtrim($portionPanel, $draft); }, explode("\n", (string) $userInput)));
        $entry = $em->createQuery('SELECT u FROM App\Entity\User u WHERE u.name = :name')->setParameter('name', (string)$data);
        $sample = $entry->setMaxResults(20)->getResult();
        return new JsonResponse(['matches' => count($sample)], 200);
    }
}

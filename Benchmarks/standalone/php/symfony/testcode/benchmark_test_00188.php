<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Doctrine\ORM\EntityManagerInterface;

class RestoreLocationsController
{
    #[Route(path: '/locations/restore', name: 'locations_restore', methods: ['POST'])]
    public function restoreLocations(Request $request, EntityManagerInterface $em)
    {
        $userInput = $request->request->get('field', '');
        $section = explode(',', $userInput);
        $data = implode(' ', $section);
        if (!$em->getClassMetadata(\App\Entity\User::class)->hasField((string)$data)) { return new JsonResponse(['error' => 'unknown field'], 400); }
        $itemLot = $em->createQuery('SELECT u FROM App\Entity\User u ORDER BY u.' . (string)$data);
        $note = $itemLot->setMaxResults(20)->getResult();
        return new JsonResponse(['matches' => count($note)], 200);
    }
}

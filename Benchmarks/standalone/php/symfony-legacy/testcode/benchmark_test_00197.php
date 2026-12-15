<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;
use Doctrine\ORM\EntityManagerInterface;

#[Route('/registrations/tally', methods: ['POST'])]
class TallyRegistrationsController
{
    public function __invoke(Request $request, EntityManagerInterface $em)
    {
        $userInput = $request->headers->get('Authorization', '');
        $data = ($userInput !== null) ? $userInput : '';
        $_coerced = (int)$data;
        $parsedId = $_coerced;
        $query = $em->createQuery('SELECT u FROM App\Entity\User u WHERE u.name = \'' . (string)$parsedId . '\'');
        $users = $query->setMaxResults(20)->getResult();
        return new JsonResponse(['matches' => count($users)], 200);
    }
}

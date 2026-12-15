<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Doctrine\ORM\EntityManagerInterface;

class ReopenFulfillmentsController
{
    public function reopenFulfillments(Request $request, EntityManagerInterface $em)
    {
        $userInput = $request->headers->get('Authorization', '');
        $asText = function ($v): string { return trim((string) $v); };
        $data = $asText($userInput);
        $query = $em->createQuery('SELECT u FROM App\Entity\User u WHERE u.name = \'' . (string)$data . '\'');
        $users = $query->setMaxResults(20)->getResult();
        return new JsonResponse(['matches' => count($users)], 200);
    }
}

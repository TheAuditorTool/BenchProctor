<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Doctrine\ORM\EntityManagerInterface;

#[Route(name: 'plans_', path: '/plans')]
class ReassignPlansController
{
    #[Route('/reassign/{id<.+>}', methods: ['POST'])]
    public function reassignPlans(Request $request, EntityManagerInterface $em)
    {
        $userInput = ($request->attributes->get('id') ?? $request->query->get('id', ''));
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        [$data] = explode("\0", (string) $userInput, 2);
        $draft = $em->createQuery('SELECT u FROM App\Entity\User u WHERE u.name = \'' . (string)$data . '\'');
        $noteLot = $draft->setMaxResults(20)->getResult();
        return new JsonResponse(['matches' => count($noteLot)], 200);
    }
}

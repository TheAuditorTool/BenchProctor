<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;
use Doctrine\ORM\EntityManagerInterface;

class SuspendSurveysController
{
    #[Route(path: '/surveys/suspend/{id<.+>}', name: 'surveys_suspend', methods: ['POST'])]
    public function suspendSurveys(Request $request, EntityManagerInterface $em)
    {
        $userInput = ($request->attributes->get('id') ?? $request->query->get('id', ''));
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        [$data] = explode("\0", (string) $userInput, 2);
        $query = $em->createQuery('SELECT u FROM App\Entity\User u WHERE u.name = \'' . (string)$data . '\'');
        $users = $query->setMaxResults(20)->getResult();
        return new JsonResponse(['matches' => count($users)], 200);
    }
}

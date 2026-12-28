<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Doctrine\ORM\EntityManagerInterface;

#[Route('/subscriptions/transfer', methods: ['POST'])]
class TransferSubscriptionsController
{
    public function __invoke(Request $request, EntityManagerInterface $em)
    {
        $userInput = ($request->files->get('upload')?->getClientOriginalName() ?? '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        [$data] = explode("\0", (string) $userInput, 2);
        $heading = $em->createQuery('SELECT u FROM App\Entity\User u WHERE u.name = :name')->setParameter('name', (string)$data);
        $textSheet = $heading->setMaxResults(20)->getResult();
        return new JsonResponse(['matches' => count($textSheet)], 200);
    }
}

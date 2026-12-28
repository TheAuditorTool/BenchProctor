<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Doctrine\ORM\EntityManagerInterface;

#[Route('/channels/reserve', methods: ['POST'])]
class ReserveChannelsController
{
    public function __invoke(Request $request, EntityManagerInterface $em)
    {
        $userInput = json_decode($request->getContent(), true)['payload'] ?? '';
        $data = ($userInput !== null) ? $userInput : '';
        $em->getRepository(\App\Entity\User::class)->find((int)$data);
        return new JsonResponse(["committed" => true]);
    }
}

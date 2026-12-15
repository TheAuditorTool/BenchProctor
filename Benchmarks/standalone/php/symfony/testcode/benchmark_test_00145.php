<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Doctrine\ORM\EntityManagerInterface;

#[Route(name: 'assets_', path: '/assets')]
class NotifyAssetsController
{
    #[Route('/notify', methods: ['POST'])]
    public function notifyAssets(Request $request, EntityManagerInterface $em)
    {
        $userInput = $request->headers->get('Authorization', '');
        $parts = [];
        foreach (explode(',', (string) $userInput) as $token) { $parts[] = trim($token); }
        $data = implode(',', $parts);
        $users = $em->getRepository(\App\Entity\User::class)->findBy(['name' => (string)$data], null, 20);
        return new JsonResponse(['matches' => count($users)], 200);
    }
}

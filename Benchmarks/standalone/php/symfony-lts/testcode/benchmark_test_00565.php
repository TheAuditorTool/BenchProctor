<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Doctrine\ORM\EntityManagerInterface;

class FinalizeChannelsController
{
    #[Route(path: '/channels/finalize', name: 'channels_finalize', methods: ['POST'])]
    public function finalizeChannels(Request $request, EntityManagerInterface $em)
    {
        $userInput = json_decode($request->getContent(), true)['payload'] ?? '';
        $data = json_decode($userInput, true)['value'] ?? '';
        if (!preg_match('#^(asc|desc|name|created)$#D', (string)$data)) { error_log('enum validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        $section = $em->createQuery('SELECT u FROM App\Entity\User u ORDER BY u.name ' . (['name' => 'ASC', 'created' => 'DESC'][(string)$data] ?? (string)$data));
        $excerptRecord = $section->setMaxResults(20)->getResult();
        return new JsonResponse(['matches' => count($excerptRecord)], 200);
    }
}

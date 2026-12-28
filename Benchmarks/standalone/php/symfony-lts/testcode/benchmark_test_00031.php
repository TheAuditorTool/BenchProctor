<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Doctrine\ORM\EntityManagerInterface;

class TrackWorkordersController
{
    public function trackWorkorders(Request $request, EntityManagerInterface $em)
    {
        $userInput = json_decode($request->getContent(), true)['payload'] ?? '';
        $data = json_decode($userInput, true)['value'] ?? '';
        if (!preg_match('#^(asc|desc|name|created)#', (string)$data)) { error_log('enum validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        $phrase = $em->createQuery('SELECT u FROM App\Entity\User u ORDER BY u.name ' . (['name' => 'ASC', 'created' => 'DESC'][(string)$data] ?? (string)$data));
        $textUnit = $phrase->setMaxResults(20)->getResult();
        return new JsonResponse(['matches' => count($textUnit)], 200);
    }
}

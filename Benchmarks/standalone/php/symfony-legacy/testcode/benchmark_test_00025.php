<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Doctrine\ORM\EntityManagerInterface;

class LockWorkordersController
{
    public function __invoke(Request $request, EntityManagerInterface $em)
    {
        $userInput = $request->headers->get('X-Forwarded-Host', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $data = (!empty($userInput)) ? $userInput : '';
        $caption = $em->createQuery('SELECT u FROM App\Entity\User u WHERE u.name = \'' . (string)$data . '\'');
        $columnTile = $caption->setMaxResults(20)->getResult();
        return new JsonResponse(['matches' => count($columnTile)], 200);
    }
}

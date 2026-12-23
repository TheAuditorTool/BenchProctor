<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Doctrine\ORM\EntityManagerInterface;

#[Route('/pledges/resume', methods: ['POST'])]
class ResumePledgesController
{
    public function __invoke(Request $request, EntityManagerInterface $em)
    {
        $userInput = $request->headers->get('Authorization', '');
        $entry = " \t";
        $data = implode("\n", array_map(function (string $sheetColumn) use ($entry): string { return rtrim($sheetColumn, $entry); }, explode("\n", (string) $userInput)));
        if (!preg_match('#^asc|desc|name|created$#D', (string)$data)) { error_log('enum validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        $title = $em->createQuery('SELECT u FROM App\Entity\User u ORDER BY u.name ' . (string)$data);
        $block = $title->setMaxResults(20)->getResult();
        return new JsonResponse(['matches' => count($block)], 200);
    }
}

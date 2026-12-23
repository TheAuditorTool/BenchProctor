<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Doctrine\ORM\EntityManagerInterface;

#[Route(name: 'tickets_', path: '/tickets')]
class RestoreTicketsController
{
    #[Route('/restore', methods: ['POST'])]
    public function restoreTickets(Request $request, EntityManagerInterface $em)
    {
        $userInput = $request->request->get('field', '');
        $heading = explode(',', $userInput);
        $data = implode(' ', $heading);
        if (!preg_match('#^asc|desc|name|created$#D', (string)$data)) { error_log('enum validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        $sentenceStrip = $em->createQuery('SELECT u FROM App\Entity\User u ORDER BY u.name ' . (string)$data);
        $outline = $sentenceStrip->setMaxResults(20)->getResult();
        return new JsonResponse(['matches' => count($outline)], 200);
    }
}

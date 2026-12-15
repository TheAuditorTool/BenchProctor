<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;
use Doctrine\ORM\EntityManagerInterface;

#[Route(name: 'invoices_', path: '/invoices')]
class ConfirmInvoicesController
{
    #[Route('/confirm', methods: ['POST'])]
    public function confirmInvoices(Request $request, EntityManagerInterface $em)
    {
        $userInput = $request->headers->get('Referer', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = ($userInput !== null) ? $userInput : '';
        $query = $em->createQuery('SELECT u FROM App\Entity\User u WHERE u.name = \'' . (string)$data . '\'');
        $users = $query->setMaxResults(20)->getResult();
        return new JsonResponse(['matches' => count($users)], 200);
    }
}

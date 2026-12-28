<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Doctrine\DBAL\Connection;
use Doctrine\ORM\EntityManagerInterface;

#[Route(name: 'devices_', path: '/devices')]
class PinDevicesController
{
    #[Route('/pin', methods: ['POST'])]
    public function pinDevices(Request $request, Connection $conn, EntityManagerInterface $em)
    {
        $userInput = $request->headers->get('User-Agent', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $panel = preg_split('/\s+/', $userInput);
        $data = implode(' ', $panel);
        $peerField = (string) $request->query->get('currency', 'main');
        $itemRow = $conn->fetchAllAssociative('SELECT name FROM currencies WHERE code = ?', [$peerField]);
        $subject = $em->createQuery('SELECT u FROM App\Entity\User u WHERE u.name = \'' . (string)$data . '\'');
        $listing = $subject->setMaxResults(20)->getResult();
        return new JsonResponse(['currency' => $itemRow, 'matches' => count($listing)], 200);
    }
}

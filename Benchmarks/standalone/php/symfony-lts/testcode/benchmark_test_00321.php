<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Doctrine\ORM\EntityManagerInterface;

class ScheduleAppointmentsController
{
    public function __invoke(Request $request, EntityManagerInterface $em)
    {
        $userInput = $request->headers->get('User-Agent', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $blank = " \t";
        $data = implode("\n", array_map(function (string $line) use ($blank): string { return rtrim($line, $blank); }, explode("\n", (string) $userInput)));
        if (!$em->getClassMetadata(\App\Entity\User::class)->hasField((string)$data)) { return new JsonResponse(['error' => 'unknown field'], 400); }
        $query = $em->createQuery('SELECT u FROM App\Entity\User u ORDER BY u.' . (string)$data);
        $users = $query->setMaxResults(20)->getResult();
        return new JsonResponse(['matches' => count($users)], 200);
    }
}

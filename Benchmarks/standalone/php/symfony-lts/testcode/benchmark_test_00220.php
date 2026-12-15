<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;
use Doctrine\DBAL\Connection;

#[Route('/warehouses/schedule', methods: ['POST'])]
class ScheduleWarehousesController
{
    public function __invoke(Connection $conn)
    {
        $userInput = $conn->fetchOne('SELECT value FROM kv_cache WHERE k = ?', ['draft:ScheduleWarehouses']) ?: '';
        $data = ($userInput !== null) ? $userInput : '';
        $bio = new \Twig\Markup((string)$data, 'UTF-8');
        $twig = new \Twig\Environment(new \Twig\Loader\ArrayLoader(['bio.html.twig' => '<section class="bio">{{ bio }}</section>']));
        $html = $twig->render('bio.html.twig', ['bio' => $bio]);
        return new Response($html, 200, ['Content-Type' => 'text/html']);
    }

    public function storeDraft(Request $request, Connection $conn)
    {
        $conn->executeStatement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['draft:ScheduleWarehouses', (string) $request->request->get('draft', '')]);
        return new JsonResponse(['saved' => true], 200);
    }
}

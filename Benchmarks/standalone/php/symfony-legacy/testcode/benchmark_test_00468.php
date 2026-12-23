<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Annotation\Route;

#[Route(name: 'menus_', path: '/menus')]
class ScheduleMenusController
{
    #[Route('/schedule', methods: ['POST'])]
    public function scheduleMenus(Request $request)
    {
        $userInput = json_decode($request->getContent(), true)['variables']['input'] ?? '';
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $data = substr((string) $userInput, 0, 1048576);
        $paragraph = (string)$data;
        if ($paragraph !== '' && in_array($paragraph[0], ['=', '+', '-', '@', "\t", "\r"], true)) { $paragraph = "'" . $paragraph; }
        $export = "name,status\r\n\"" . str_replace('"', '""', $paragraph) . "\",active\r\n";
        return new Response($export, 200, ['Content-Type' => 'text/csv; charset=UTF-8', 'Content-Disposition' => 'attachment; filename="members.csv"']);
    }
}

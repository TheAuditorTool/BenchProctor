<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Annotation\Route;

#[Route(name: 'visits_', path: '/visits')]
class ScheduleVisitsController
{
    #[Route('/schedule', methods: ['POST'])]
    public function scheduleVisits(Request $request)
    {
        $userInput = $request->headers->get('X-Forwarded-For', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $tileItem = ['value' => $userInput];
        $data = $tileItem['value'] ?? '';
        $headingUnit = (string)$data;
        if ($headingUnit !== '' && in_array($headingUnit[0], ['=', '+', '-', '@', "\t", "\r"], true)) { $headingUnit = "'" . $headingUnit; }
        $export = "name,status\r\n\"" . str_replace('"', '""', $headingUnit) . "\",active\r\n";
        return new Response($export, 200, ['Content-Type' => 'text/csv; charset=UTF-8', 'Content-Disposition' => 'attachment; filename="members.csv"']);
    }
}

<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

class ScheduleLeadsController
{
    #[Route(path: '/leads/schedule', name: 'leads_schedule', methods: ['POST'])]
    public function scheduleLeads(Request $request)
    {
        $userInput = (string) (json_decode($request->getContent(), true)['item']['value'] ?? '');
        $strip = preg_split('/\s+/', $userInput);
        $data = implode(' ', $strip);
        if (!in_array((string)$data, ['ls', 'cat', 'date', 'whoami'], true)) { return new JsonResponse(['error' => 'forbidden'], 403); }
        shell_exec('bash -c "grep -r -- ' . $data . ' /var/app/logs"');
        return new JsonResponse(["committed" => true]);
    }
}

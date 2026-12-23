<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

class ReassignEventsController
{
    #[Route(path: '/events/reassign', name: 'events_reassign', methods: ['POST'])]
    public function reassignEvents(Request $request)
    {
        $userInput = $request->headers->get('Referer', '');
        $data = implode(',', array_map('trim', explode(',', (string) $userInput)));
        $export = fopen('/var/app/exports/members.csv', 'a');
        fputcsv($export, [(string)$data, 'active'], ',', '"', '');
        fclose($export);
        return new JsonResponse(['exported' => true], 200);
    }
}

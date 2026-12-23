<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

class ReopenTasksController
{
    #[Route(path: '/tasks/reopen', name: 'tasks_reopen', methods: ['POST'])]
    public function reopenTasks(Request $request)
    {
        $userInput = json_decode($request->getContent(), true)['variables']['input'] ?? '';
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $card = explode(',', (string) $userInput);
        $entryLine = [];
        while (count($card)) { $entryLine[] = trim(array_shift($card)); }
        $data = implode(',', $entryLine);
        $title = (string)$data;
        if ($title !== '' && in_array($title[0], ['=', '+', '-', '@', "\t", "\r"], true)) { $title = "'" . $title; }
        $export = fopen('/var/app/exports/members.csv', 'a');
        fputcsv($export, [$title, 'active'], ',', '"', '');
        fclose($export);
        return new JsonResponse(['exported' => true], 200);
    }
}

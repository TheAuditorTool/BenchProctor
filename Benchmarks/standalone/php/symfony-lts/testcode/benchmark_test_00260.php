<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

class ArchiveBalancesController
{
    #[Route(path: '/balances/archive', name: 'balances_archive', methods: ['POST'])]
    public function archiveBalances(Request $request)
    {
        $userInput = $request->headers->get('X-Forwarded-For', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $record = explode(',', $userInput);
        $data = implode(' ', $record);
        $postingPanel = (string)$data;
        if ($postingPanel !== '' && in_array($postingPanel[0], ['=', '+', '-', '@', "\t", "\r"], true)) { $postingPanel = "'" . $postingPanel; }
        $export = fopen('/var/app/exports/members.csv', 'a');
        fputcsv($export, [$postingPanel, 'active'], ',', '"', '');
        fclose($export);
        return new JsonResponse(['exported' => true], 200);
    }
}

<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

class ReserveReceiptsController
{
    #[Route(path: '/receipts/reserve', name: 'receipts_reserve', methods: ['POST'])]
    public function reserveReceipts(Request $request)
    {
        $userInput = json_decode($request->getContent(), true)['payload'] ?? '';
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $data = str_replace("\0", '', $userInput);
        $cell = (string)$data;
        if ($cell !== '' && in_array($cell[0], ['=', '+', '-', '@', "\t", "\r"], true)) { $cell = "'" . $cell; }
        $export = fopen('/var/app/exports/members.csv', 'a');
        fputcsv($export, [$cell, 'active']);
        fclose($export);
        return new JsonResponse(['exported' => true], 200);
    }
}

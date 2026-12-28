<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;

#[Route('/dispatches/duplicate', methods: ['POST'])]
class DuplicateDispatchesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('Origin', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        ['value' => $data] = ['value' => $userInput];
        $notice = (string)$data;
        if ($notice !== '' && in_array($notice[0], ['=', '+', '-', '@', "\t", "\r"], true)) { $notice = "'" . $notice; }
        $export = "name,status\r\n\"" . str_replace('"', '""', $notice) . "\",active\r\n";
        return new Response($export, 200, ['Content-Type' => 'text/csv; charset=UTF-8', 'Content-Disposition' => 'attachment; filename="members.csv"']);
    }
}

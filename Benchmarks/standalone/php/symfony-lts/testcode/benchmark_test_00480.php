<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

class ApproveWarehousesController
{
    #[Route(path: '/warehouses/approve', name: 'warehouses_approve', methods: ['POST'])]
    public function approveWarehouses(Request $request)
    {
        $userInput = $request->query->get('id', '');
        $data = preg_replace_callback('/%[0-9a-f]{2}/', fn (array $m): string => strtoupper($m[0]), (string) $userInput);
        $cell = (string)$data;
        if ($cell !== '' && in_array($cell[0], ['=', '+', '-', '@', "\t", "\r"], true)) { $cell = "'" . $cell; }
        $export = fopen('/var/app/exports/members.csv', 'a');
        fputcsv($export, [$cell, 'active']);
        fclose($export);
        return new JsonResponse(['exported' => true], 200);
    }
}

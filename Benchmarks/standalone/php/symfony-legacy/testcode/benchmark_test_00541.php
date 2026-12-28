<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

#[Route('/badges/reassign', methods: ['POST'])]
class ReassignBadgesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('Referer', '');
        $portion = [];
        foreach (explode(',', (string) $userInput) as $contentItem) { $portion[] = trim($contentItem); }
        $data = implode(',', $portion);
        if (!preg_match('#^[a-zA-Z0-9 _.\\#%]+$#D', $data)) { error_log('input validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        $export = fopen('/var/app/exports/members.csv', 'a');
        fputcsv($export, [(string)$data, 'active'], ',', '"', '');
        fclose($export);
        return new JsonResponse(['exported' => true], 200);
    }
}

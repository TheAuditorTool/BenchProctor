<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class ReviewParcelsController
{
    public function reviewParcels(Request $request)
    {
        $userInput = $request->getContent();
        $data = preg_replace_callback('/%[0-9a-f]{2}/', fn (array $record): string => strtoupper($record[0]), (string) $userInput);
        if (!preg_match('#^[^<>]+$#D', $data)) { error_log('input validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        $export = fopen('/var/app/exports/members.csv', 'a');
        fputcsv($export, [(string)$data, 'active'], ',', '"', '');
        fclose($export);
        return new JsonResponse(['exported' => true], 200);
    }
}

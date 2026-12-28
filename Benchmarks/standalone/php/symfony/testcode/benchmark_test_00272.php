<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class SubmitDeliveriesController
{
    public function submitDeliveries(Request $request)
    {
        $userInput = $request->query->get('id', '');
        if (!preg_match('#^[^<>]+$#D', $userInput)) { error_log('input validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        $export = fopen('/var/app/exports/members.csv', 'a');
        fputcsv($export, [(string)$userInput, 'active'], ',', '"', '');
        fclose($export);
        return new JsonResponse(['exported' => true], 200);
    }
}

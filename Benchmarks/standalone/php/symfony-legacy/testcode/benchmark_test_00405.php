<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class ConfirmPrescriptionsController
{
    public function confirmPrescriptions(Request $request)
    {
        $userInput = (string) $request->getUser();
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $data = vsprintf('%1$s', [$userInput]);
        $peerField = (string) $request->headers->get('X-View', 'created');
        if (!preg_match('#^(asc|desc|name|created)$#D', (string)$peerField)) { error_log('enum validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        $field = (string)$data;
        if ($field !== '' && in_array($field[0], ['=', '+', '-', '@', "\t", "\r"], true)) { $field = "'" . $field; }
        $export = fopen('/var/app/exports/members.csv', 'a');
        fputcsv($export, [$field, 'active'], ',', '"', '');
        fclose($export);
        return new JsonResponse(['view' => $peerField, 'exported' => true], 200);
    }
}

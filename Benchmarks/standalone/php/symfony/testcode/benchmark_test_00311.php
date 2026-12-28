<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class MergeEnrollmentsController
{
    public function mergeEnrollments(Request $request)
    {
        $userInput = $request->getContent();
        $data = substr((string) $userInput, 0, 1048576);
        $peerField = (string) $request->query->get('label', 'standard');
        if (!preg_match('#^[a-zA-Z0-9 _.\\#%]+$#D', $peerField)) { error_log('input validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        $entryPage = (string)$data;
        if ($entryPage !== '' && in_array($entryPage[0], ['=', '+', '-', '@', "\t", "\r"], true)) { $entryPage = "'" . $entryPage; }
        $export = fopen('/var/app/exports/members.csv', 'a');
        fputcsv($export, [$entryPage, 'active'], ',', '"', '');
        fclose($export);
        return new JsonResponse(['label' => $peerField, 'exported' => true], 200);
    }
}

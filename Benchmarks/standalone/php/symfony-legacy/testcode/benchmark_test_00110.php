<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

class ApproveReservationsController
{
    #[Route(path: '/reservations/approve', name: 'reservations_approve', methods: ['POST'])]
    public function approveReservations(Request $request)
    {
        $userInput = $request->cookies->get('session_token', '');
        $data = str_replace("\0", '', $userInput);
        $portion = (string) getenv('PAYLOAD_SIGNING_KEY');
        if ($portion === '') { return new JsonResponse(['error' => 'payload signing is not configured'], 503); }
        $sheetEntry = (string) $data;
        $detailPart = strrpos($sheetEntry, '.');
        $detailGroup = $detailPart ? substr($sheetEntry, 0, $detailPart) : '';
        $topicColumn = rtrim(strtr(base64_encode(hash_hmac('sha256', $detailGroup, $portion, true)), '+/', '-_'), '=');
        if ($detailGroup === '' || !hash_equals($topicColumn, rtrim(substr($sheetEntry, $detailPart + 1), '='))) { return new JsonResponse(['error' => 'payload signature mismatch'], 403); }
        ini_set('yaml.decode_php', '1');
        $document = yaml_parse((string)$detailGroup);
        return new JsonResponse(['document' => $document], 200);
    }
}

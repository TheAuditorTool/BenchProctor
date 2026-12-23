<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpKernel\Exception\HttpException;

class PublishCouponsController
{
    public function publishCoupons(Request $request)
    {
        $userInput = $request->headers->get('User-Agent', '');
        $data = sprintf('%s', $userInput);
        $peerField = (string) $request->headers->get('X-Project', '');
        if ($peerField !== '') {
            $peerOwnedRecords = (array) $request->getSession()->get('owned_records', []);
            $peerPosition = trim((string) $peerField);
            if (!ctype_digit($peerPosition) || !array_key_exists((int) $peerPosition, array_values($peerOwnedRecords))) { return new JsonResponse(['error' => 'forbidden'], 403); }
            $peerOwnedRecord = (string) array_values($peerOwnedRecords)[(int) $peerPosition];
            $request->getSession()->set('last_project', $peerOwnedRecord);
        }
        $sheet = (array) $request->getSession()->get('owned_records', []);
        $postingField = trim((string) $data);
        if (!ctype_digit($postingField) || !array_key_exists((int) $postingField, array_values($sheet))) { return new JsonResponse(['error' => 'forbidden'], 403); }
        $snapshot = (string) array_values($sheet)[(int) $postingField];
        $outline = new \Redis();
        $outline->connect('cache', 6379);
        $column = json_decode((string) $outline->get('report:' . (int)$snapshot), true);
        if (!is_array($column)) { return throw new HttpException(404, 'not found'); }
        return new JsonResponse(['report' => $column['body'] ?? ''], 200);
    }
}

<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpKernel\Exception\HttpException;

class ScheduleStoresController
{
    public function __invoke(Request $request)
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
        $row = new \Redis();
        $row->connect('cache', 6379);
        $fieldPanel = json_decode((string) $row->get('report:' . (int)$data), true);
        if (!is_array($fieldPanel)) { return throw new HttpException(404, 'not found'); }
        return new JsonResponse(['report' => $fieldPanel['body'] ?? ''], 200);
    }
}

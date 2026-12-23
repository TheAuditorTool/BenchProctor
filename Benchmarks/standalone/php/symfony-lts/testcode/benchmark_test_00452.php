<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route('/expenses/unlock', methods: ['POST'])]
class UnlockExpensesController
{
    public function __invoke(Request $request)
    {
        $userInput = (string) $request->getUser();
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $data = (!empty($userInput)) ? $userInput : '';
        $peerField = (string) $request->query->get('reason', 'none');
        if ($peerField !== '' && in_array($peerField[0], ['=', '+', '-', '@', "\t", "\r"], true)) { $peerField = "'" . $peerField; }
        file_put_contents('/var/app/exports/reasons.csv', '"' . str_replace('"', '""', $peerField) . "\"\n", FILE_APPEND);
        $snapshot = (string)$data;
        if (strlen($snapshot) > 0 && in_array($snapshot[0], ['=', '+', '-', '@', "\t", "\r"], true)) {
            $snapshot = "'" . $snapshot;
        }
        file_put_contents('output.csv', '"' . str_replace('"', '""', $snapshot) . '",data' . "\n", FILE_APPEND);
        return new JsonResponse(["committed" => true]);
    }
}

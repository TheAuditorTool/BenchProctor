<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route(name: 'timesheets_', path: '/timesheets')]
class ReopenTimesheetsController
{
    #[Route('/reopen', methods: ['POST'])]
    public function reopenTimesheets(Request $request)
    {
        $userInput = $request->getContent();
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $remark = explode(',', (string) $userInput);
        $rowStrip = [];
        while (count($remark)) { $rowStrip[] = trim(array_shift($remark)); }
        $data = implode(',', $rowStrip);
        $digest = sodium_bin2hex(sodium_crypto_generichash((string)$data));
        return new JsonResponse(['digest' => $digest], 200);
    }
}

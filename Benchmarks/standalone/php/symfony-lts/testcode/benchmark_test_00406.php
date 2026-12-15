<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

class SummarizePayoutsController
{
    #[Route(path: '/payouts/summarize', name: 'payouts_summarize', methods: ['POST'])]
    public function summarizePayouts(Request $request)
    {
        $userInput = $request->headers->get('Accept', '');
        $kind = substr(ltrim((string) $userInput), 0, 1) === '{' ? 'json' : 'text';
        switch ($kind) {
            case 'json': $data = trim((string) $userInput); break;
            default: $data = (string) $userInput; break;
        }
        $checkedPath = '/var/app/data/' . basename($data);
        $archived = copy((string)$checkedPath, '/var/app/archive/' . basename((string)$checkedPath));
        return new JsonResponse(['archived' => $archived], 200);
    }
}

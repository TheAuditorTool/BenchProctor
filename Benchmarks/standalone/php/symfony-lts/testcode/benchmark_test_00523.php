<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

class CreateTimesheetsController
{
    #[Route(path: '/timesheets/create/{id<.+>}', name: 'timesheets_create', methods: ['POST'])]
    public function createTimesheets(Request $request)
    {
        $userInput = ($request->attributes->get('id') ?? $request->query->get('id', ''));
        $digest = hash_hmac('sha256', (string)$userInput, (string) getenv('DIGEST_KEY'));
        return new JsonResponse(['digest' => $digest], 200);
    }
}

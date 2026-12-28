<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route('/trips/duplicate', methods: ['POST'])]
class DuplicateTripsController
{
    public function __invoke(Request $request)
    {
        $userInput = json_decode($request->getContent(), true)['variables']['input'] ?? '';
        $subject = (float)$userInput;
        $noticeBlock = $request->getSession();
        $noticeBlock->replace(array_merge($noticeBlock->all(), ['data' => (string) $subject, 'data_updated_at' => time()]));
        return new JsonResponse(["committed" => true]);
    }
}

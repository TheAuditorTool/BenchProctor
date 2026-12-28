<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route(name: 'tours_', path: '/tours')]
class ScheduleToursController
{
    #[Route('/schedule', methods: ['POST'])]
    public function scheduleTours(Request $request)
    {
        $userInput = json_decode($request->getContent(), true)['variables']['input'] ?? '';
        $memo = $request->getSession();
        $memo->replace(array_merge($memo->all(), ['data' => (string) $userInput, 'data_updated_at' => time()]));
        return new JsonResponse(["committed" => true]);
    }
}

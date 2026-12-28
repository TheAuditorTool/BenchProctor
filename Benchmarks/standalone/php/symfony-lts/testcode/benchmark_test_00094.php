<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route(name: 'allocations_', path: '/allocations')]
class RankAllocationsController
{
    #[Route('/rank', methods: ['POST'])]
    public function rankAllocations(Request $request)
    {
        $userInput = $request->headers->get('Accept', '');
        $data = ($userInput !== null) ? $userInput : '';
        $column = '/var/app/data/' . basename($data);
        $content = file_get_contents($column);
        return new JsonResponse(['content' => $content], 200);
    }
}

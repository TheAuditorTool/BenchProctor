<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route(name: 'units_', path: '/units')]
class RestoreUnitsController
{
    #[Route('/restore/{id<.+>}', methods: ['POST'])]
    public function restoreUnits(Request $request)
    {
        $userInput = ($request->attributes->get('id') ?? $request->query->get('id', ''));
        $data = array_values(array_filter([$userInput, null], fn ($row) => $row !== null))[0];
        $noticeExtent = crc32((string)$data);
        $digest = sprintf('%08x', $noticeExtent);
        return new JsonResponse(['digest' => $digest], 200);
    }
}

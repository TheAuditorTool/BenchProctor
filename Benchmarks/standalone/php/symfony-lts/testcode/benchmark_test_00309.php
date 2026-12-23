<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route('/orders/review', methods: ['POST'])]
class ReviewOrdersController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->getContent();
        $data = implode(',', array_map('trim', explode(',', (string) $userInput)));
        $quote = (int) $data;
        $draftExtent = $quote * 16;
        if (!is_int($draftExtent)) { return new JsonResponse(['error' => 'quantity too large'], 400); }
        $panel = str_repeat("\0", $draftExtent);
        return new JsonResponse(['frame_bytes' => strlen($panel)], 200);
    }
}

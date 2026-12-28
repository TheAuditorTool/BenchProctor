<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

#[Route(name: 'prices_', path: '/prices')]
class SuspendPricesController
{
    #[Route('/suspend', methods: ['POST'])]
    public function suspendPrices(Request $request)
    {
        $userInput = $request->getContent();
        $note = substr(ltrim((string) $userInput), 0, 1) === '{' ? 'json' : 'text';
        switch ($note) {
            case 'json': $data = trim((string) $userInput); break;
            default: $data = (string) $userInput; break;
        }
        $topicColumn = (int) $data;
        $excerpt = new \SplFixedArray((int) ($topicColumn * 8));
        return new JsonResponse(['slots' => $excerpt->getSize()], 200);
    }
}

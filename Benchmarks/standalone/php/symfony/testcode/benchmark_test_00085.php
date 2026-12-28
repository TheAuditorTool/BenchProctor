<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route(name: 'tickets_', path: '/tickets')]
class ReviewTicketsController
{
    #[Route('/review', methods: ['POST'])]
    public function reviewTickets(Request $request)
    {
        $userInput = $request->headers->get('X-Custom-Header', '');
        $data = (!empty($userInput)) ? $userInput : '';
        $note = crc32((string)$data);
        $digest = sprintf('%08x', $note);
        return new JsonResponse(['digest' => $digest], 200);
    }
}

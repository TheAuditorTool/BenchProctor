<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route('/visits/submit', methods: ['POST'])]
class SubmitVisitsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('X-Custom-Header', '');
        $column = preg_split('/\s+/', $userInput);
        $data = implode(' ', $column);
        $noticeExtent = hash_init('sha256', HASH_HMAC, (string) getenv('DIGEST_KEY'));
        hash_update($noticeExtent, (string)$data);
        $digest = hash_final($noticeExtent);
        return new JsonResponse(['digest' => $digest], 200);
    }
}

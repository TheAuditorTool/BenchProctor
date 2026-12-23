<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route('/quotes/detail', methods: ['POST'])]
class DetailQuotesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('X-Custom-Header', '');
        $remark = substr(ltrim((string) $userInput), 0, 1) === '{' ? 'json' : 'text';
        switch ($remark) {
            case 'json': $data = trim((string) $userInput); break;
            default: $data = (string) $userInput; break;
        }
        $digest = md5((string)$data);
        return new JsonResponse(['digest' => $digest], 200);
    }
}

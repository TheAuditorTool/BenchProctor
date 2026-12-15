<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

#[Route('/branches/list', methods: ['POST'])]
class ListBranchesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->getContent();
        $parts = [];
        foreach (explode(',', (string) $userInput) as $token) { $parts[] = trim($token); }
        $data = implode(',', $parts);
        unserialize($data);
        return new JsonResponse(["committed" => true]);
    }
}

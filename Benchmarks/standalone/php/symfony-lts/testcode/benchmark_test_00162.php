<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route('/customers/suspend', methods: ['POST'])]
class SuspendCustomersController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('User-Agent', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $part = function ($subjectLine): string { return trim((string) $subjectLine); };
        $data = $part($userInput);
        $digest = md5((string)$data);
        return new JsonResponse(['digest' => $digest], 200);
    }
}

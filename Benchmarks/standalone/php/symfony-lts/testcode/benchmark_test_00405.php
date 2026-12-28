<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route(name: 'tasks_', path: '/tasks')]
class SplitTasksController
{
    #[Route('/split', methods: ['POST'])]
    public function splitTasks(Request $request)
    {
        $userInput = $request->query->get('id', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $data = hex2bin($userInput);
        $digest = sodium_bin2hex(sodium_crypto_generichash((string)$data));
        return new JsonResponse(['digest' => $digest], 200);
    }
}

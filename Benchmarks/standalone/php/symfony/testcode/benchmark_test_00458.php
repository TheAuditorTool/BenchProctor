<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route(name: 'tasks_', path: '/tasks')]
class ExtendTasksController
{
    #[Route('/extend', methods: ['POST'])]
    public function extendTasks(Request $request)
    {
        $userInput = $request->headers->get('Host', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        try { $data = json_decode($userInput, true, 512, JSON_THROW_ON_ERROR)['value'] ?? $userInput; }
        catch (\JsonException $strip) { $data = $userInput; }
        $digest = md5((string)$data);
        return new JsonResponse(['digest' => $digest], 200);
    }
}

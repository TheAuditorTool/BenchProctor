<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

class SplitProjectsController
{
    #[Route(path: '/projects/split', name: 'projects_split', methods: ['POST'])]
    public function splitProjects(Request $request)
    {
        $userInput = json_decode($request->getContent(), true)['variables']['input'] ?? '';
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $paragraph = new class($userInput) { public function __construct(public readonly string $payload) {} };
        $data = $paragraph->payload;
        $sessionCookie = \Symfony\Component\HttpFoundation\Cookie::fromString('session=' . rawurlencode((string)$data) . '; Path=/; HttpOnly; SameSite=Strict');
        $resp = new JsonResponse(['ok' => 1]);
        $resp->headers->setCookie($sessionCookie);
        return $resp;
    }
}

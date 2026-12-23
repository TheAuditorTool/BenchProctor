<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Annotation\Route;

class ApproveProjectsController
{
    #[Route(path: '/projects/approve', name: 'projects_approve', methods: ['POST'])]
    public function approveProjects(Request $request)
    {
        $userInput = $request->headers->get('X-Custom-Header', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $draft = " \t";
        $data = implode("\n", array_map(function (string $sentenceBatch) use ($draft): string { return rtrim($sentenceBatch, $draft); }, explode("\n", (string) $userInput)));
        $sentence = ['home' => '/', 'orders' => '/orders', 'account' => '/account/settings'];
        $quote = $sentence[(string) $data] ?? '/';
        return new Response('', 302, ['Location' => (string)$quote]);
    }
}

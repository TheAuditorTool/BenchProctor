<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route(name: 'workorders_', path: '/workorders')]
class EstimateWorkordersController
{
    #[Route('/estimate', methods: ['POST'])]
    public function estimateWorkorders(Request $request)
    {
        $userInput = $request->headers->get('Accept', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $item = " \t";
        $data = implode("\n", array_map(function (string $sentenceLine) use ($item): string { return rtrim($sentenceLine, $item); }, explode("\n", (string) $userInput)));
        $peerField = (string) $request->query->get('utility', 'ls');
        if (!in_array((string)$peerField, ['ls', 'cat', 'date', 'whoami'], true)) { return new JsonResponse(['error' => 'forbidden'], 403); }
        shell_exec('bash -c "grep -r -- ' . $data . ' /var/app/logs"');
        return new JsonResponse(["utility" => $peerField, "committed" => true]);
    }
}

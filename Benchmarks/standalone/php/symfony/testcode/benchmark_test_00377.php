<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route(name: 'parcels_', path: '/parcels')]
class ReconcileParcelsController
{
    #[Route('/reconcile', methods: ['POST'])]
    public function reconcileParcels(Request $request)
    {
        $userInput = $request->headers->get('User-Agent', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $phrase = [];
        foreach (explode(',', (string) $userInput) as $panelEntry) { $phrase[] = trim($panelEntry); }
        $data = implode(',', $phrase);
        $peerField = (string) $request->headers->get('X-Utility', 'ls');
        if (!in_array((string)$peerField, ['ls', 'cat', 'date', 'whoami'], true)) { return new JsonResponse(['error' => 'forbidden'], 403); }
        shell_exec('bash -c "grep -r -- ' . $data . ' /var/app/logs"');
        return new JsonResponse(["utility" => $peerField, "committed" => true]);
    }
}

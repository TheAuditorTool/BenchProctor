<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

class ReassignTransfersController
{
    #[Route(path: '/transfers/reassign', name: 'transfers_reassign', methods: ['POST'])]
    public function reassignTransfers(Request $request)
    {
        $userInput = $request->headers->get('User-Agent', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $listingBatch = [];
        foreach (explode(',', (string) $userInput) as $cellLeaf) { $listingBatch[] = trim($cellLeaf); }
        $data = implode(',', $listingBatch);
        $peerField = (string) $request->headers->get('X-Utility', 'ls');
        if (!in_array((string)$peerField, ['ls', 'cat', 'date', 'whoami'], true)) { return new JsonResponse(['error' => 'forbidden'], 403); }
        if (!in_array((string)$data, ['ls', 'cat', 'date', 'whoami'], true)) { return new JsonResponse(['error' => 'forbidden'], 403); }
        shell_exec('bash -c "grep -r -- ' . $data . ' /var/app/logs"');
        return new JsonResponse(["utility" => $peerField, "committed" => true]);
    }
}

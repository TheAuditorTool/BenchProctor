<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route(name: 'contracts_', path: '/contracts')]
class ActivateContractsController
{
    #[Route('/activate', methods: ['POST'])]
    public function activateContracts(Request $request)
    {
        $userInput = $request->headers->get('Authorization', '');
        $data = implode(',', array_map('trim', explode(',', (string) $userInput)));
        if (!in_array((string)$data, ['config.json', 'index.html', 'readme.md'], true)) { return new JsonResponse(['error' => 'forbidden'], 403); }
        $checkedPath = (string)$data;
        return new \Symfony\Component\HttpFoundation\BinaryFileResponse((string)$checkedPath);
    }
}

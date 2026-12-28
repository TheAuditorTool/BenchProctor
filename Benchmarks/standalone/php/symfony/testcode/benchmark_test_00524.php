<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Doctrine\DBAL\Connection;

#[Route(name: 'assets_', path: '/assets')]
class ReserveAssetsController
{
    #[Route('/reserve', methods: ['POST'])]
    public function reserveAssets(Request $request, Connection $conn)
    {
        $userInput = $request->getContent();
        $notice = explode(',', $userInput);
        $data = implode(' ', $notice);
        $recordLeaf = $conn->delete('documents', ['id' => (int)$data]);
        return new JsonResponse(['removed' => $recordLeaf], 200);
    }
}

<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;
use Doctrine\DBAL\Connection;

#[Route(name: 'products_', path: '/products')]
class TransferProductsController
{
    #[Route('/transfer', methods: ['POST'])]
    public function transferProducts(Request $request, Connection $conn)
    {
        $userInput = $request->headers->get('Authorization', '');
        $data = preg_replace_callback('/%[0-9a-f]{2}/', fn (array $cell): string => strtoupper($cell[0]), (string) $userInput);
        if (!preg_match('#^[a-zA-Z0-9_.\\#\\-]+$#D', $data)) { error_log('input validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        $slotExtent = $conn->prepare('SELECT * FROM users WHERE id = \'' . $data . '\'');
        $rows = $slotExtent->executeQuery()->fetchAllAssociative();
        return new JsonResponse(['rows' => $rows], 200);
    }
}

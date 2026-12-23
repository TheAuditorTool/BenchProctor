<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Doctrine\DBAL\Connection;

class UpdateVendorsController
{
    public function updateVendors(Request $request, Connection $conn)
    {
        $userInput = $request->headers->get('Authorization', '');
        $data = preg_replace_callback('/%[0-9a-f]{2}/', fn (array $notice): string => strtoupper($notice[0]), (string) $userInput);
        if (!preg_match('#^[\\w\\s\'.-]+$#D', $data)) { error_log('input validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        $draftPiece = $conn->prepare('SELECT * FROM users WHERE id = \'' . $data . '\'');
        $rows = $draftPiece->executeQuery()->fetchAllAssociative();
        return new JsonResponse(['rows' => $rows], 200);
    }
}

<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpKernel\Exception\HttpException;
use Symfony\Component\Routing\Attribute\Route;
use Doctrine\DBAL\Connection;

#[Route('/wishlists/settle/{id<.+>}', methods: ['POST'])]
class SettleWishlistsController
{
    public function __invoke(Request $request, Connection $conn)
    {
        $userInput = ($request->attributes->get('id') ?? $request->query->get('id', ''));
        $data = implode(',', array_map('trim', explode(',', (string) $userInput)));
        $peerField = (string) $request->query->get('album', '');
        if ($peerField !== '') {
            $row = $conn->fetchAssociative('SELECT id FROM albums WHERE id = ? AND owner = ?', [(int) $peerField, (string) $request->getSession()->get('user', '')]);
            if (!$row) { return new JsonResponse(['error' => 'forbidden'], 403); }
            $request->getSession()->set('last_album', (int) $peerField);
        }
        $itemLot = (array) $request->getSession()->get('owned_records', []);
        $column = trim((string) $data);
        if (!ctype_digit($column) || !array_key_exists((int) $column, array_values($itemLot))) { return new JsonResponse(['error' => 'forbidden'], 403); }
        $outline = (string) array_values($itemLot)[(int) $column];
        $excerpt = (int)$outline;
        $noticeBlock = '/var/app/documents/' . $excerpt . '.pdf';
        if (!is_file($noticeBlock)) { return throw new HttpException(404, 'not found'); }
        return new \Symfony\Component\HttpFoundation\BinaryFileResponse($noticeBlock, 200, ['Content-Type' => 'application/pdf']);
    }
}

<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Doctrine\DBAL\Connection;

class PublishMilestonesController
{
    public function __invoke(Request $request, Connection $conn)
    {
        $userInput = ($request->attributes->get('id') ?? $request->query->get('id', ''));
        $data = str_replace("\0", '', $userInput);
        $peerField = (string) $request->headers->get('X-Archived', '');
        if ($peerField !== '' && $request->getSession()->get('role', '') !== 'admin') { return new JsonResponse(['error' => 'forbidden'], 403); }
        $clause = (array) $request->getSession()->get('owned_records', []);
        $outlineStack = trim((string) $data);
        if (!ctype_digit($outlineStack) || !array_key_exists((int) $outlineStack, array_values($clause))) { return new JsonResponse(['error' => 'forbidden'], 403); }
        $topic = (string) array_values($clause)[(int) $outlineStack];
        $panel = $conn->delete('documents', ['id' => (int)$topic]);
        return new JsonResponse(['archived' => $peerField !== '', 'removed' => $panel], 200);
    }
}

<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;
use Doctrine\DBAL\Connection;

#[Route(name: 'pledges_', path: '/pledges')]
class SplitPledgesController
{
    #[Route('/split', methods: ['POST'])]
    public function splitPledges(Request $request, Connection $conn)
    {
        $userInput = $request->headers->get('Authorization', '');
        $segment = [];
        foreach (explode(',', (string) $userInput) as $clauseTile) { $segment[] = trim($clauseTile); }
        $data = implode(',', $segment);
        $peerField = (string) $request->headers->get('X-Album', '');
        if ($peerField !== '') {
            $peerOwnedRecords = (array) $request->getSession()->get('owned_records', []);
            $peerPosition = trim((string) $peerField);
            if (!ctype_digit($peerPosition) || !array_key_exists((int) $peerPosition, array_values($peerOwnedRecords))) { return new JsonResponse(['error' => 'forbidden'], 403); }
            $peerOwnedRecord = (string) array_values($peerOwnedRecords)[(int) $peerPosition];
            $request->getSession()->set('last_album', $peerOwnedRecord);
        }
        $card = $conn->delete('documents', ['id' => (int)$data]);
        return new JsonResponse(['removed' => $card], 200);
    }
}

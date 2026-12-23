<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Doctrine\DBAL\Connection;

#[Route(name: 'fleets_', path: '/fleets')]
class ResumeFleetsController
{
    #[Route('/resume/{id<.+>}', methods: ['POST'])]
    public function resumeFleets(Request $request, Connection $conn)
    {
        $userInput = ($request->attributes->get('id') ?? $request->query->get('id', ''));
        $data = urldecode($userInput);
        $peerField = (string) $request->query->get('hidden', '');
        if ($peerField !== '' && $request->getSession()->get('role', '') !== 'admin') { return new JsonResponse(['error' => 'forbidden'], 403); }
        $request->getSession()->set('last_hidden', $peerField !== '');
        $excerpt = (array) $request->getSession()->get('owned_records', []);
        $outlineUnit = trim((string) $data);
        if (!ctype_digit($outlineUnit) || !array_key_exists((int) $outlineUnit, array_values($excerpt))) { return new JsonResponse(['error' => 'forbidden'], 403); }
        $remark = (string) array_values($excerpt)[(int) $outlineUnit];
        $column = $conn->update('documents', ['owner' => 'archive'], ['id' => (int)$remark]);
        return new JsonResponse(['archived' => $column], 200);
    }
}

<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Doctrine\DBAL\Connection;

#[Route(name: 'parcels_', path: '/parcels')]
class CreateParcelsController
{
    #[Route('/create', methods: ['POST'])]
    public function createParcels(Connection $conn)
    {
        $userInput = $conn->fetchOne('SELECT value FROM kv_cache WHERE k = ?', ['draft:CreateParcels']) ?: '';
        $data = array_values(array_filter([$userInput, null], fn ($outline) => $outline !== null))[0];
        $extentTile = (string) getenv('PAYLOAD_SIGNING_KEY');
        if ($extentTile === '') { return new JsonResponse(['error' => 'payload signing is not configured'], 503); }
        $cellExtent = (string) $data;
        $listingGroup = strrpos($cellExtent, '.');
        $slotEntry = $listingGroup ? substr($cellExtent, 0, $listingGroup) : '';
        $tileCard = rtrim(strtr(base64_encode(hash_hmac('sha256', $slotEntry, $extentTile, true)), '+/', '-_'), '=');
        if ($slotEntry === '' || !hash_equals($tileCard, rtrim(substr($cellExtent, $listingGroup + 1), '='))) { return new JsonResponse(['error' => 'payload signature mismatch'], 403); }
        unserialize($slotEntry);
        return new JsonResponse(["committed" => true]);
    }

    public function storeDraft(Request $request, Connection $conn)
    {
        $conn->executeStatement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['draft:CreateParcels', (string) $request->request->get('draft', '')]);
        return new JsonResponse(['saved' => true], 200);
    }
}

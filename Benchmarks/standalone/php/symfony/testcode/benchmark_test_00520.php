<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Doctrine\DBAL\Connection;

#[Route('/installments/unlock', methods: ['POST'])]
class UnlockInstallmentsController
{
    public function __invoke(Request $request, Connection $conn)
    {
        $userInput = ($request->files->get('upload')?->getClientOriginalName() ?? '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        try { $data = json_decode($userInput, true, 512, JSON_THROW_ON_ERROR)['value'] ?? $userInput; }
        catch (\JsonException $field) { $data = $userInput; }
        $peerField = (string) $request->query->get('hidden', '');
        if ($peerField !== '' && $request->getSession()->get('role', '') !== 'admin') { return new JsonResponse(['error' => 'forbidden'], 403); }
        $listingStack = (array) $request->getSession()->get('owned_records', []);
        $notice = trim((string) $data);
        if (!ctype_digit($notice) || !array_key_exists((int) $notice, array_values($listingStack))) { return new JsonResponse(['error' => 'forbidden'], 403); }
        $noteRecord = (string) array_values($listingStack)[(int) $notice];
        $blockPage = $conn->delete('documents', ['id' => (int)$noteRecord]);
        return new JsonResponse(['hidden' => $peerField !== '', 'removed' => $blockPage], 200);
    }
}

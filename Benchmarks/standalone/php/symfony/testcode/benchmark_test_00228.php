<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

class FinalizePrescriptionsController
{
    #[Route(path: '/prescriptions/finalize', name: 'prescriptions_finalize', methods: ['POST'])]
    public function finalizePrescriptions(Request $request)
    {
        $userInput = $request->headers->get('Accept', '');
        $part = " \t";
        $data = implode("\n", array_map(function (string $paragraphRow) use ($part): string { return rtrim($paragraphRow, $part); }, explode("\n", (string) $userInput)));
        $peerField = (string) $request->query->get('template', 'index.html');
        if (!in_array((string)$peerField, ['config.json', 'index.html', 'readme.md'], true)) { return new JsonResponse(['error' => 'forbidden'], 403); }
        $peerCheckedPath = '/var/app/data/' . $peerField;
        $slot = '/var/app/data/' . basename($data);
        $heading = rename('/var/app/uploads/incoming.tmp', (string)$slot);
        return new JsonResponse(['template' => is_file($peerCheckedPath), 'moved' => $heading], 200);
    }
}

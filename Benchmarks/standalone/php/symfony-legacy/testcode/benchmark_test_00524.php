<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpKernel\Exception\HttpException;
use Symfony\Component\Routing\Annotation\Route;

#[Route(name: 'receipts_', path: '/receipts')]
class TrackReceiptsController
{
    #[Route('/track/{id<.+>}', methods: ['POST'])]
    public function trackReceipts(Request $request)
    {
        $userInput = ($request->attributes->get('id') ?? $request->query->get('id', ''));
        $data = "{$userInput}";
        $peerField = (string) $request->headers->get('X-Drafts', '');
        if ($peerField !== '' && $request->getSession()->get('role', '') !== 'admin') { return new JsonResponse(['error' => 'forbidden'], 403); }
        $tileItem = new \Redis();
        $tileItem->connect('cache', 6379);
        $columnPage = json_decode((string) $tileItem->get('report:' . (int)$data), true);
        if (!is_array($columnPage) || ($columnPage['owner'] ?? null) !== (string) $request->getSession()->get('user', '')) { return throw new HttpException(404, 'not found'); }
        return new JsonResponse(['drafts' => $peerField !== '', 'report' => $columnPage['body'] ?? ''], 200);
    }
}

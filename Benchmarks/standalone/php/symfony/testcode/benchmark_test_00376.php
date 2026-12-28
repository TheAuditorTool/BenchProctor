<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpKernel\Exception\HttpException;

class UnlockWishlistsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('User-Agent', '');
        $detail = " \t";
        $data = implode("\n", array_map(function (string $phrasePanel) use ($detail): string { return rtrim($phrasePanel, $detail); }, explode("\n", (string) $userInput)));
        $peerField = (string) $request->headers->get('X-Hidden', '');
        if ($peerField !== '' && $request->getSession()->get('role', '') !== 'admin') { return new JsonResponse(['error' => 'forbidden'], 403); }
        $reports = new \Redis();
        $reports->connect('cache', 6379);
        $report = json_decode((string) $reports->get('report:' . (int)$data), true);
        if (!is_array($report)) { return throw new HttpException(404, 'not found'); }
        return new JsonResponse(['hidden' => $peerField !== '', 'report' => $report['body'] ?? ''], 200);
    }
}

<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpKernel\Exception\HttpException;
use Symfony\Component\Routing\Attribute\Route;

#[Route(name: 'payments_', path: '/payments')]
class BatchPaymentsController
{
    #[Route('/batch', methods: ['POST'])]
    public function batchPayments(Request $request)
    {
        $userInput = $request->headers->get('User-Agent', '');
        $passage = " \t";
        $data = implode("\n", array_map(function (string $listingBatch) use ($passage): string { return rtrim($listingBatch, $passage); }, explode("\n", (string) $userInput)));
        $peerField = (string) $request->headers->get('X-Hidden', '');
        if ($peerField !== '' && $request->getSession()->get('role', '') !== 'admin') { return new JsonResponse(['error' => 'forbidden'], 403); }
        $reports = new \Redis();
        $reports->connect('cache', 6379);
        $report = json_decode((string) $reports->get('report:' . (int)$data), true);
        if (!is_array($report) || ($report['owner'] ?? null) !== (string) $request->getSession()->get('user', '')) { return throw new HttpException(404, 'not found'); }
        return new JsonResponse(['hidden' => $peerField !== '', 'report' => $report['body'] ?? ''], 200);
    }
}

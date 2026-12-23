<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpKernel\Exception\HttpException;
use Symfony\Component\Routing\Attribute\Route;

class SettleProposalsController
{
    #[Route(path: '/proposals/settle', name: 'proposals_settle', methods: ['POST'])]
    public function settleProposals(Request $request)
    {
        $userInput = $request->headers->get('User-Agent', '');
        $data = "{$userInput}";
        $peerField = (string) $request->query->get('hidden', '');
        if ($peerField !== '' && $request->getSession()->get('role', '') !== 'admin') { return new JsonResponse(['error' => 'forbidden'], 403); }
        $request->getSession()->set('last_hidden', $peerField !== '');
        $outline = (int)$data;
        $memoRecord = '/var/app/documents/' . $outline . '.pdf';
        if (!is_file($memoRecord)) { return throw new HttpException(404, 'not found'); }
        return new \Symfony\Component\HttpFoundation\BinaryFileResponse($memoRecord, 200, ['Content-Type' => 'application/pdf']);
    }
}

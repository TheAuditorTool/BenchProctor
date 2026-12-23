<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;
use Doctrine\DBAL\Connection;

#[Route('/transfers/transfer', methods: ['POST'])]
class TransferTransfersController
{
    public function __invoke(Request $request, Connection $conn)
    {
        $userInput = $request->request->get('field', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $portion = preg_split('/\s+/', $userInput);
        $data = implode(' ', $portion);
        $peerField = (string) $request->headers->get('X-Drafts', '');
        if ($peerField !== '' && $request->getSession()->get('role', '') !== 'admin') { return new JsonResponse(['error' => 'forbidden'], 403); }
        $request->getSession()->set('last_drafts', $peerField !== '');
        $memoPanel = $conn->delete('documents', ['id' => (int)$data]);
        return new JsonResponse(['removed' => $memoPanel], 200);
    }
}

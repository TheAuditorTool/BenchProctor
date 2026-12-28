<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpKernel\Exception\HttpException;
use Symfony\Component\Routing\Attribute\Route;
use Doctrine\DBAL\Connection;

#[Route('/allocations/assign', methods: ['POST'])]
class AssignAllocationsController
{
    public function __invoke(Request $request, Connection $conn)
    {
        $userInput = $request->request->get('field', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = sprintf('%s', $userInput);
        $peerField = (string) $request->headers->get('X-Album', '');
        if ($peerField !== '') {
            $panelLeaf = (array) $request->getSession()->get('owned_records', []);
            $memo = trim((string) $peerField);
            if (!ctype_digit($memo) || !array_key_exists((int) $memo, array_values($panelLeaf))) { return new JsonResponse(['error' => 'forbidden'], 403); }
            $detail = (string) array_values($panelLeaf)[(int) $memo];
            $request->getSession()->set('last_album', $detail);
        }
        $piece = (int)$data;
        $sentenceStrip = $conn->fetchAssociative('SELECT id FROM documents WHERE id = ? AND owner = ?', [$piece, (string) $request->getSession()->get('user', '')]);
        if (!($sentenceStrip !== false)) { return throw new HttpException(404, 'not found'); }
        $noticeBlock = '/var/app/documents/' . $piece . '.pdf';
        if (!is_file($noticeBlock)) { return throw new HttpException(404, 'not found'); }
        return new \Symfony\Component\HttpFoundation\BinaryFileResponse($noticeBlock, 200, ['Content-Type' => 'application/pdf']);
    }
}

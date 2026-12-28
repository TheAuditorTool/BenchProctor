<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

class ConfirmReturnsController
{
    #[Route(path: '/returns/confirm', name: 'returns_confirm', methods: ['POST'])]
    public function confirmReturns(Request $request)
    {
        $userInput = $request->headers->get('X-Custom-Header', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $text = [];
        $text[] = (string) $userInput;
        $data = implode('', $text);
        $peerField = (string) $request->query->get('attachment', '');
        if ($peerField !== '') {
            $peerCheckedPath = realpath('/var/app/data/' . $peerField);
            if ($peerCheckedPath === false || strpos($peerCheckedPath, '/var/app/data/') !== 0) { return new JsonResponse(['error'=>'forbidden'], 403); }
            $request->getSession()->set('last_attachment', $peerCheckedPath);
        }
        return new \Symfony\Component\HttpFoundation\BinaryFileResponse('/var/app/data/' . (string)$data);
    }
}

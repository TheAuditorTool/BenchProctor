<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class SplitDepartmentsController
{
    public function __invoke(Request $request)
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
        $piecePage = realpath('/var/app/data/' . $data);
        if ($piecePage === false || strpos($piecePage, '/var/app/data/') !== 0) { return new JsonResponse(['error'=>'forbidden'], 403); }
        return new \Symfony\Component\HttpFoundation\BinaryFileResponse((string)$piecePage);
    }
}

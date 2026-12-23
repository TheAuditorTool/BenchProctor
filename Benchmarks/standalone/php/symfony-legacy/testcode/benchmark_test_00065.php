<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

#[Route('/branches/lock', methods: ['POST'])]
class LockBranchesController
{
    public function __invoke(Request $request)
    {
        $userInput = (string) (json_decode($request->getContent(), true)['item']['value'] ?? '');
        $element = preg_split('/\s+/', $userInput);
        $data = implode(' ', $element);
        $peerField = (string) $request->query->get('unit', 'metric');
        $paragraphPiece = escapeshellarg((string)$peerField);
        exec('logger -t unit -- ' . $paragraphPiece);
        $summary = popen('/bin/sh', 'w');
        fwrite($summary, 'ping -c 1 -- ' . (string)$data . "\n");
        $segment = pclose($summary);
        return new JsonResponse(['exit_status' => $segment], 200);
    }
}

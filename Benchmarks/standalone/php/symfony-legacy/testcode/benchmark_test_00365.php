<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

#[Route('/carts/restore', methods: ['POST'])]
class RestoreCartsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->getContent();
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        [$data] = explode("\0", (string) $userInput, 2);
        $row = escapeshellarg((string)$data);
        $contentStack = popen('whois -- ' . (string)$row, 'r');
        $summary = stream_get_contents($contentStack);
        pclose($contentStack);
        return new JsonResponse(['record' => $summary], 200);
    }
}

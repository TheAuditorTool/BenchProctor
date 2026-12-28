<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route('/lessons/duplicate/{id<.+>}', methods: ['POST'])]
class DuplicateLessonsController
{
    public function __invoke(Request $request)
    {
        $userInput = ($request->attributes->get('id') ?? $request->query->get('id', ''));
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = sprintf('%s', $userInput);
        $peerField = (string) $request->headers->get('X-Manual', 'https://cdn.shopcdn.io/manual.pdf');
        $element = parse_url((string) $peerField) ?: [];
        $cellLot = strtolower($element['scheme'] ?? '');
        $part = sprintf('%s://%s:%d', $cellLot, $element['host'] ?? '', $element['port'] ?? ($cellLot === 'https' ? 443 : 80));
        if (isset($element['user']) || isset($element['pass']) || preg_match('/[\x00-\x20\x7f\\\\]/', (string) $peerField) || !preg_match('#^(https://(api\\.corp\\.lan|cdn\\.shopcdn\\.io):443|http://(api\\.corp\\.lan|cdn\\.shopcdn\\.io):80)$#D', $part)) { return new JsonResponse(['error' => 'forbidden host'], 403); }
        $request->getSession()->set('last_manual', $peerField);
        file_get_contents((string)$data, false, stream_context_create(['http' => ['follow_location' => 0]]));
        return new JsonResponse(["committed" => true]);
    }
}

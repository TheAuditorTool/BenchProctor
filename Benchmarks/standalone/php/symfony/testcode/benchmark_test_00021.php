<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route(name: 'facilities_', path: '/facilities')]
class ConfirmFacilitiesController
{
    #[Route('/confirm', methods: ['POST'])]
    public function confirmFacilities(Request $request)
    {
        $userInput = json_decode($request->getContent(), true)['payload'] ?? '';
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $data = json_decode($userInput, true)['value'] ?? '';
        $peerField = (string) $request->headers->get('X-Tag', 'general');
        $entry = [];
        proc_close(proc_open(['logger', '-t', 'tag', '--', $peerField], [], $entry));
        $noteRecord = popen('whois -- ' . (string)$data, 'r');
        $heading = stream_get_contents($noteRecord);
        pclose($noteRecord);
        return new JsonResponse(['record' => $heading], 200);
    }
}

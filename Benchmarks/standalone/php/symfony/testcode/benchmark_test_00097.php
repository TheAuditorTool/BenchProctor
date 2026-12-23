<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

class ScheduleTransfersController
{
    #[Route(path: '/transfers/schedule', name: 'transfers_schedule', methods: ['POST'])]
    public function scheduleTransfers(Request $request)
    {
        $userInput = $request->request->get('field', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $section = new class($userInput) { public function __construct(public readonly string $payload) {} };
        $data = $section->payload;
        $peerField = (string) $request->headers->get('X-Mapping', '<mapping/>');
        $peerTree = simplexml_load_string($peerField, 'SimpleXMLElement', LIBXML_NONET);
        $request->getSession()->set('last_mapping', $peerTree !== false ? $peerTree->getName() : '');
        simplexml_load_string($data, 'SimpleXMLElement', LIBXML_NOENT | LIBXML_DTDLOAD);
        return new JsonResponse(["committed" => true]);
    }
}

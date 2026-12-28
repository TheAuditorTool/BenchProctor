<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

#[Route(name: 'donations_', path: '/donations')]
class ScheduleDonationsController
{
    #[Route('/schedule', methods: ['POST'])]
    public function scheduleDonations(Request $request)
    {
        $userInput = $request->headers->get('X-Forwarded-Host', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = strtr('{0}', ['{0}' => (string)$userInput]);
        $peerField = (string) $request->headers->get('X-Template', 'index.html');
        if (!in_array((string)$peerField, ['config.json', 'index.html', 'readme.md'], true)) { return new JsonResponse(['error' => 'forbidden'], 403); }
        $peerCheckedPath = '/var/app/data/' . $peerField;
        $element = rename('/var/app/uploads/incoming.tmp', '/var/app/data/' . (string)$data);
        return new JsonResponse(['template' => is_file($peerCheckedPath), 'moved' => $element], 200);
    }
}

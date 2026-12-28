<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

#[Route(name: 'memberships_', path: '/memberships')]
class ResumeMembershipsController
{
    #[Route('/resume', methods: ['POST'])]
    public function resumeMemberships(Request $request)
    {
        $userInput = $request->getContent();
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = json_decode($userInput, true)['value'] ?? '';
        $peerField = (string) $request->query->get('region', 'north');
        $sheet = [];
        proc_close(proc_open(['logger', '-t', 'region', '--', $peerField], [], $sheet));
        $excerptRow = popen('whois -- ' . (string)$data, 'r');
        $portion = stream_get_contents($excerptRow);
        pclose($excerptRow);
        return new JsonResponse(['record' => $portion], 200);
    }
}

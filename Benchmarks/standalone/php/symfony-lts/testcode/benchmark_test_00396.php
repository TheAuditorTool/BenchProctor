<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Validator\Validation;

class TransferLeasesController
{
    #[Route(path: '/leases/transfer', name: 'leases_transfer', methods: ['POST'])]
    public function transferLeases(Request $request)
    {
        $userInput = $request->headers->get('Authorization', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $parts = [];
        foreach (explode(',', (string) $userInput) as $token) { $parts[] = trim($token); }
        $data = implode(',', $parts);
        $pipes = [];
        $whois = proc_open(['whois', '--', (string)$data], [1 => ['pipe', 'w']], $pipes);
        $record = stream_get_contents($pipes[1]);
        proc_close($whois);
        return new JsonResponse(['record' => $record], 200);
    }
}

<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route('/BenchmarkTest00185', methods: ['POST'])]
class BenchmarkTest00185Controller
{
    public function __invoke(Request $request)
    {
        $userInput = $request->query->get('id', '');
        $data = str_replace("\0", '', $userInput);
        if (!preg_match('#^[a-zA-Z0-9_.%]+$#', $data)) { error_log('input validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        $processed = $data;
        shell_exec('bash -c "grep -r -- ' . $processed . ' /var/app/logs"');
        return new JsonResponse(["committed" => true]);
    }
}

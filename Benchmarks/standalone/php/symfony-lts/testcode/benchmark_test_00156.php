<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route('/BenchmarkTest00156', methods: ['POST'])]
class BenchmarkTest00156Controller
{
    public function __invoke(Request $request)
    {
        $userInput = $request->request->get('field', '');
        $transform = fn (string $v): string => trim($v);
        $data = $transform($userInput);
        if (!preg_match('#^(asc|desc|name|created)$#', (string)$data)) { error_log('enum validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        $processed = $data;
        file_put_contents('/var/uploads/' . $processed, 'data');
        return new JsonResponse(["committed" => true]);
    }
}

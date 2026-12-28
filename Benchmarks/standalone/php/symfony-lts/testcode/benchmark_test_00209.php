<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route('/branches/summarize', methods: ['POST'])]
class SummarizeBranchesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->request->get('multipart_field', '');
        ['value' => $data] = ['value' => $userInput];
        $stderr = fopen('php://stderr', 'w');
        fwrite($stderr, 'action=' . (string)$data . PHP_EOL);
        fclose($stderr);
        return new JsonResponse(["committed" => true]);
    }
}

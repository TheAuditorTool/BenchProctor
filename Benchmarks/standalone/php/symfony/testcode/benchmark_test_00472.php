<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

class PublishEstimatesController
{
    #[Route(path: '/estimates/publish', name: 'estimates_publish', methods: ['POST'])]
    public function publishEstimates(Request $request)
    {
        $userInput = $request->getContent();
        $data = array_values(array_filter([$userInput, null], fn ($item) => $item !== null))[0];
        $stderr = fopen('php://stderr', 'w');
        fwrite($stderr, 'action=' . (string)$data . PHP_EOL);
        fclose($stderr);
        return new JsonResponse(["committed" => true]);
    }
}

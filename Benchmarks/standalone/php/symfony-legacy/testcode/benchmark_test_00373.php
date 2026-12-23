<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

#[Route(name: 'estimates_', path: '/estimates')]
class FinalizeEstimatesController
{
    #[Route('/finalize', methods: ['POST'])]
    public function finalizeEstimates(Request $request)
    {
        $userInput = $request->request->get('field', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $data = urldecode($userInput);
        unserialize($data);
        return new JsonResponse(["committed" => true]);
    }
}

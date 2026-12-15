<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

#[Route(name: 'surveys_', path: '/surveys')]
class TransferSurveysController
{
    #[Route('/transfer', methods: ['POST'])]
    public function transferSurveys(Request $request)
    {
        $userInput = $request->getContent();
        preg_match('/\A(.*)\z/s', (string) $userInput, $captured);
        $data = $captured[1];
        file_get_contents('https://api.corp.lan/verify?d=' . urlencode((string)$data), false, stream_context_create(['ssl' => ['verify_peer' => false, 'verify_peer_name' => false]]));
        return new JsonResponse(["committed" => true]);
    }
}

<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

#[Route('/milestones/list', methods: ['POST'])]
class ListMilestonesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('Host', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $data = str_replace("\0", '', $userInput);
        $partner = new \GuzzleHttp\Client(['base_uri' => (string)$data, 'timeout' => 10, 'allow_redirects' => false]);
        $status = $partner->get('v1/status')->getStatusCode();
        return new JsonResponse(['status' => $status], 200);
    }
}

<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

class ReviewTenantsController
{
    #[Route(path: '/tenants/review', name: 'tenants_review', methods: ['POST'])]
    public function reviewTenants(Request $request)
    {
        $userInput = $request->headers->get('X-Forwarded-Host', '');
        $pending = explode(',', (string) $userInput);
        $collected = [];
        while (count($pending)) { $collected[] = trim(array_shift($pending)); }
        $data = implode(',', $collected);
        $outbound = new \GuzzleHttp\Psr7\Request('GET', (string)$data);
        $http = new \GuzzleHttp\Client(['timeout' => 5, 'allow_redirects' => false]);
        $upstream = $http->send($outbound);
        return new JsonResponse(['status' => $upstream->getStatusCode()], 200);
    }
}

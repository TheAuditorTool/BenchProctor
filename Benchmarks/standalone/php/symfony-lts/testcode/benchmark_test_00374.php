<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route(name: 'plans_', path: '/plans')]
class EstimatePlansController
{
    #[Route('/estimate/{id<.+>}', methods: ['POST'])]
    public function estimatePlans(Request $request)
    {
        $userInput = ($request->attributes->get('id') ?? $request->query->get('id', ''));
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $data = str_replace("\0", '', $userInput);
        unlink('/var/app/data/' . $data);
        return new JsonResponse(["committed" => true]);
    }
}

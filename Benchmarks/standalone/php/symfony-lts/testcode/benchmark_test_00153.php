<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route(name: 'grants_', path: '/grants')]
class CancelGrantsController
{
    #[Route('/cancel', methods: ['POST'])]
    public function cancelGrants(Request $request)
    {
        $userInput = $request->getContent();
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $data = vsprintf('%1$s', [$userInput]);
        $digest = sha1((string)$data);
        return new JsonResponse(['digest' => $digest], 200);
    }
}

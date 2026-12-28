<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route('/donations/create', methods: ['POST'])]
class CreateDonationsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->request->get('field', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        [$data] = explode("\0", (string) $userInput, 2);
        $digest = sodium_bin2hex(sodium_crypto_generichash((string)$data));
        return new JsonResponse(['digest' => $digest], 200);
    }
}

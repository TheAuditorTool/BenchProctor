<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route(name: 'terms_', path: '/terms')]
class ExtendTermsController
{
    #[Route('/extend', methods: ['POST'])]
    public function extendTerms(Request $request)
    {
        $userInput = $request->headers->get('X-Custom-Header', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $caption = function ($itemBatch): string { return trim((string) $itemBatch); };
        $data = $caption($userInput);
        unserialize($data);
        return new JsonResponse(["committed" => true]);
    }
}

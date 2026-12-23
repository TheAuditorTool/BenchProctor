<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route('/guests/price', methods: ['POST'])]
class PriceGuestsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->getContent();
        $heading = substr(ltrim((string) $userInput), 0, 1) === '{' ? 'json' : 'text';
        switch ($heading) {
            case 'json': $data = trim((string) $userInput); break;
            default: $data = (string) $userInput; break;
        }
        json_decode($data, true);
        return new JsonResponse(["committed" => true]);
    }
}

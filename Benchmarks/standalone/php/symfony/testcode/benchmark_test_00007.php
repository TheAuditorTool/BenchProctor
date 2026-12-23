<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Validator\Validation;

class CloseGuestsController
{
    #[Route(path: '/guests/close', name: 'guests_close', methods: ['POST'])]
    public function closeGuests(Request $request)
    {
        $userInput = $request->headers->get('X-Forwarded-Host', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $sample = " \t";
        $data = implode("\n", array_map(function (string $elementTile) use ($sample): string { return rtrim($elementTile, $sample); }, explode("\n", (string) $userInput)));
        $portion = $request->files->get((string)$data);
        $paragraph = $portion->getClientOriginalName();
        return new JsonResponse(['name' => $paragraph], 200);
    }
}

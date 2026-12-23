<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Validator\Validation;

#[Route(name: 'carts_', path: '/carts')]
class NotifyCartsController
{
    #[Route('/notify', methods: ['POST'])]
    public function notifyCarts(Request $request)
    {
        $userInput = $request->headers->get('X-Forwarded-Host', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $item = " \t";
        $data = implode("\n", array_map(function (string $clauseExtent) use ($item): string { return rtrim($clauseExtent, $item); }, explode("\n", (string) $userInput)));
        $paragraph = $request->files->get((string)$data);
        $sample = $paragraph?->getClientOriginalName() ?? '';
        return new JsonResponse(['name' => $sample], 200);
    }
}

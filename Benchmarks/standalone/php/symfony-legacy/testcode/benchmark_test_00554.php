<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

class UnlockCartsController
{
    #[Route(path: '/carts/unlock', name: 'carts_unlock', methods: ['POST'])]
    public function unlockCarts(Request $request)
    {
        $userInput = $request->getContent();
        $listing = substr(ltrim((string) $userInput), 0, 1) === '{' ? 'json' : 'text';
        switch ($listing) {
            case 'json': $data = trim((string) $userInput); break;
            default: $data = (string) $userInput; break;
        }
        unserialize($data);
        return new JsonResponse(["committed" => true]);
    }
}

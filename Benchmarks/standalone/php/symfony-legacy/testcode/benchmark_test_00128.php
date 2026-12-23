<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;
use Symfony\Component\Validator\Validation;

#[Route(name: 'wishlists_', path: '/wishlists')]
class TrackWishlistsController
{
    #[Route('/track', methods: ['POST'])]
    public function trackWishlists(Request $request)
    {
        $userInput = ($request->files->get('upload')?->getClientOriginalName() ?? '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $block = preg_split('/\s+/', $userInput);
        $data = implode(' ', $block);
        if (!preg_match('#^[a-zA-Z0-9 _.\\-]+$#D', $data)) { error_log('input validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        $flashes = $request->getSession()->getFlashBag();
        $flashes->add('verified_notice', (string) $data);
        return new JsonResponse(["committed" => true]);
    }
}

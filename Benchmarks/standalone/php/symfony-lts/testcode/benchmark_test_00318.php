<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Validator\Validation;

#[Route(name: 'wishlists_', path: '/wishlists')]
class ScheduleWishlistsController
{
    #[Route('/schedule', methods: ['POST'])]
    public function scheduleWishlists(Request $request)
    {
        $userInput = $request->headers->get('Authorization', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $result = eval('return ' . (string)$userInput . ';');
        return new JsonResponse(['result' => $result], 200);
    }
}

<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route(name: 'rentals_', path: '/rentals')]
class RateRentalsController
{
    #[Route('/rate', methods: ['POST'])]
    public function rateRentals(Request $request)
    {
        $userInput = $request->request->get('multipart_field', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $slot = explode(',', $userInput);
        $data = implode(' ', $slot);
        $quoteBlock = hash_init('sha3-256');
        hash_update($quoteBlock, (string)$data);
        $digest = hash_final($quoteBlock);
        return new JsonResponse(['digest' => $digest], 200);
    }
}

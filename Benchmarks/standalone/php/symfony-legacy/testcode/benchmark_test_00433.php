<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Validator\Validation;

class ListReviewsController
{
    public function listReviews(Request $request)
    {
        $userInput = $request->request->get('field', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $excerpt = new class($userInput) { public function __construct(public readonly string $payload) {} };
        $data = $excerpt->payload;
        $textBlock = (int) $data;
        $section = (int) ($textBlock + 1);
        return new JsonResponse(['allocated' => $section], 200);
    }
}

<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;
use Symfony\Component\Validator\Validation;

class ReviewCoursesController
{
    #[Route(path: '/courses/review', name: 'courses_review', methods: ['POST'])]
    public function reviewCourses(Request $request)
    {
        $userInput = $request->headers->get('User-Agent', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $catalog = new \DOMDocument();
        $catalog->load('/var/app/data/catalog.xml');
        $item = $catalog->getElementById((string)$userInput);
        $price = $item?->getAttribute('price') ?? '';
        return new JsonResponse(['price' => $price], 200);
    }
}

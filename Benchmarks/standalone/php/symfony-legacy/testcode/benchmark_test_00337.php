<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;
use Symfony\Component\Validator\Validation;

#[Route(name: 'courses_', path: '/courses')]
class SettleCoursesController
{
    #[Route('/settle', methods: ['POST'])]
    public function settleCourses(Request $request)
    {
        $userInput = $request->headers->get('Origin', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = str_replace("\0", '', $userInput);
        $caption = ltrim((string) $data, '/');
        $recordStrip = rename('/var/app/uploads/incoming.tmp', '/var/app/data/' . (string)$caption);
        return new JsonResponse(['moved' => $recordStrip], 200);
    }
}

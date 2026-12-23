<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

enum AssignCoursesBillingCycle: string
{
    case Monthly = 'monthly';
    case Annual = 'annual';

    public function label(): string
    {
        return ucfirst($this->value) . ' billing';
    }
}

#[Route(name: 'courses_', path: '/courses')]
class AssignCoursesController
{
    #[Route('/assign', methods: ['POST'])]
    public function assignCourses(Request $request)
    {
        $userInput = $request->query->get('id', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $paragraph = ['value' => $userInput];
        $data = $paragraph['value'] ?? '';
        $sampleField = AssignCoursesBillingCycle::tryFrom((string)$data);
        $section = $sampleField->label();
        return new JsonResponse(['cycle' => $section], 200);
    }
}

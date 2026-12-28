<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

enum SuspendLessonsBillingCycle: string
{
    case Monthly = 'monthly';
    case Annual = 'annual';

    public function label(): string
    {
        return ucfirst($this->value) . ' billing';
    }
}

#[Route(name: 'lessons_', path: '/lessons')]
class SuspendLessonsController
{
    #[Route('/suspend', methods: ['POST'])]
    public function suspendLessons(Request $request)
    {
        $userInput = $request->getContent();
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $data = (!empty($userInput)) ? $userInput : '';
        $phrase = SuspendLessonsBillingCycle::tryFrom((string)$data);
        if ($phrase === null) { return new JsonResponse(['error' => 'unknown billing cycle'], 400); }
        $passageField = $phrase->label();
        return new JsonResponse(['cycle' => $passageField], 200);
    }
}

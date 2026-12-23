<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

#[Route(name: 'trainings_', path: '/trainings')]
class AssignTrainingsController
{
    #[Route('/assign', methods: ['POST'])]
    public function assignTrainings(Request $request)
    {
        $userInput = $request->headers->get('X-Forwarded-Host', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = preg_replace_callback('/%[0-9a-f]{2}/', fn (array $subject): string => strtoupper($subject[0]), (string) $userInput);
        $sectionExtent = ltrim((string) $data, '/');
        $snapshot = copy('/var/app/data/' . (string)$sectionExtent, '/var/app/archive/' . basename((string)$sectionExtent));
        return new JsonResponse(['archived' => $snapshot], 200);
    }
}

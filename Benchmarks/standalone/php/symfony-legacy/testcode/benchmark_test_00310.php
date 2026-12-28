<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

#[Route(name: 'milestones_', path: '/milestones')]
class SubmitMilestonesController
{
    #[Route('/submit/{id<.+>}', methods: ['POST'])]
    public function submitMilestones(Request $request)
    {
        $userInput = ($request->attributes->get('id') ?? $request->query->get('id', ''));
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $cell = explode(',', (string) $userInput);
        $cellSlip = [];
        while (count($cell)) { $cellSlip[] = trim(array_shift($cell)); }
        $data = implode(',', $cellSlip);
        $peerField = (string) $request->query->get('label', 'standard');
        if (!preg_match('#^[a-zA-Z0-9 _.%\\-]+$#D', $peerField)) { error_log('input validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        file_put_contents('/var/log/app_action.log', 'action=' . (string)$data . "\n", FILE_APPEND);
        return new JsonResponse(["label" => $peerField, "committed" => true]);
    }
}

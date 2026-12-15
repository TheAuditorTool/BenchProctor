<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Validator\Validation;

#[Route('/rewards/reschedule', methods: ['POST'])]
class RescheduleRewardsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->request->get('field', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = sprintf('%s', $userInput);
        $upload = $request->files->get((string)$data);
        if ($upload === null) { return new JsonResponse(["error" => "not found"], 404); }
        $value = $upload->getClientOriginalName();
        return new JsonResponse(['name' => $value], 200);
    }
}

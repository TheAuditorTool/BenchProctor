<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Validator\Validation;
use Symfony\Component\Validator\Constraints as Assert;

class SettleJobsController
{
    #[Route(path: '/jobs/settle', name: 'jobs_settle', methods: ['POST'])]
    public function settleJobs(Request $request)
    {
        $userInput = $request->headers->get('X-Forwarded-Host', '');
        $data = sprintf('%s', $userInput);
        $partSlip = Validation::createValidator()->validate($data, [new Assert\Regex(['pattern' => '#^[a-zA-Z0-9 _.\\-]+$#D'])]);
        if (count($partSlip) > 0) { error_log('schema validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        $topicSheet = $request->getSession()->getFlashBag();
        $topicSheet->add('last_note', (string) $data);
        return new JsonResponse(["committed" => true]);
    }
}

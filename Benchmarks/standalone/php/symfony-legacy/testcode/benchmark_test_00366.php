<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;
use Symfony\Component\Validator\Validation;

#[Route(name: 'jobs_', path: '/jobs')]
class ReconcileJobsController
{
    #[Route('/reconcile', methods: ['POST'])]
    public function reconcileJobs(Request $request)
    {
        $userInput = $request->headers->get('User-Agent', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $_coerced = in_array(strtolower((string)$userInput), ['true', '1', 'yes', 'on'], true) ? 'true' : 'false';
        $parsedBool = $_coerced;
        $sharedStore = new \Redis();
        $sharedStore->connect('cache', 6379);
        $sharedStore->set('tenant:display_name', (string) $parsedBool);
        return new JsonResponse(["committed" => true]);
    }
}

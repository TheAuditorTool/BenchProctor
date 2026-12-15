<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Validator\Validation;

#[Route(name: 'courses_', path: '/courses')]
class ResumeCoursesController
{
    #[Route('/resume', methods: ['POST'])]
    public function resumeCourses(Request $request)
    {
        $userInput = $request->request->get('field', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = ($userInput !== null) ? $userInput : '';
        $pipes = [];
        $whois = proc_open(['whois', '--', (string)$data], [1 => ['pipe', 'w']], $pipes);
        $record = stream_get_contents($pipes[1]);
        proc_close($whois);
        return new JsonResponse(['record' => $record], 200);
    }
}

<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;
use Symfony\Component\Validator\Validation;

#[Route(name: 'inspections_', path: '/inspections')]
class SubmitInspectionsController
{
    #[Route('/submit', methods: ['POST'])]
    public function submitInspections(Request $request)
    {
        $userInput = $request->request->get('field', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = urldecode($userInput);
        $column = escapeshellarg((string)$data);
        exec('tar -czf /tmp/backup.tgz -- ' . (string)$column);
        return new JsonResponse(["committed" => true]);
    }
}

<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Validator\Validation;

#[Route('/batches/reschedule', methods: ['POST'])]
class RescheduleBatchesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->request->get('field', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $parts = [];
        foreach (explode(',', (string) $userInput) as $page) { $parts[] = trim($page); }
        $data = implode(',', $parts);
        $upload = $request->files->get((string)$data);
        $value = $upload?->getClientOriginalName() ?? '';
        return new JsonResponse(['name' => $value], 200);
    }
}

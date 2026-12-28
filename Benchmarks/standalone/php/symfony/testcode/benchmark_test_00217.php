<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Validator\Validation;

#[Route(name: 'transfers_', path: '/transfers')]
class ResumeTransfersController
{
    #[Route('/resume', methods: ['POST'])]
    public function resumeTransfers(Request $request)
    {
        $userInput = $request->request->get('field', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = vsprintf('%1$s', [$userInput]);
        $portion = str_replace('../', '', (string) $data);
        file_put_contents('/var/uploads/' . $portion, 'data');
        return new JsonResponse(["committed" => true]);
    }
}

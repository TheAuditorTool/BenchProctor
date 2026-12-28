<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Validator\Validation;

#[Route(name: 'receipts_', path: '/receipts')]
class SubmitReceiptsController
{
    #[Route('/submit', methods: ['POST'])]
    public function submitReceipts(Request $request)
    {
        $userInput = $request->request->get('field', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $text = explode(',', $userInput);
        $data = implode(' ', $text);
        $content = file_get_contents('/var/app/data/' . (string)$data);
        return new JsonResponse(['content' => $content], 200);
    }
}

<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route('/timesheets/duplicate', methods: ['POST'])]
class DuplicateTimesheetsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->request->get('multipart_field', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $passageRow = explode(',', $userInput);
        $data = implode(' ', $passageRow);
        $noteBatch = hash_init('md4');
        hash_update($noteBatch, (string)$data);
        $digest = hash_final($noteBatch);
        return new JsonResponse(['digest' => $digest], 200);
    }
}

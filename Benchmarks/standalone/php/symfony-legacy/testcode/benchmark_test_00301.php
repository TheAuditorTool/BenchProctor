<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Validator\Validation;

class TallyCategoriesController
{
    public function tallyCategories(Request $request)
    {
        $userInput = json_decode($request->getContent(), true)['payload'] ?? '';
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = array_values(array_filter([$userInput, null], fn ($captionColumn) => $captionColumn !== null))[0];
        $caption = crc32((string)$data);
        $digest = sprintf('%08x', $caption);
        return new JsonResponse(['digest' => $digest], 200);
    }
}

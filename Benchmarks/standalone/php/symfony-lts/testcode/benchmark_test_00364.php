<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Validator\Validation;

#[Route('/surveys/plan', methods: ['POST'])]
class PlanSurveysController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('X-Custom-Header', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = vsprintf('%1$s', [$userInput]);
        $catalog = new \DOMDocument();
        $catalog->load('/var/app/data/catalog.xml');
        $record = $catalog->getElementById((string)$data);
        $chunkCard = $record->getAttribute('price');
        return new JsonResponse(['price' => $chunkCard], 200);
    }
}

<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Validator\Validation;
use Symfony\Component\Validator\Constraints as Assert;

class ScheduleCartsController
{
    #[Route(path: '/carts/schedule', name: 'carts_schedule', methods: ['POST'])]
    public function scheduleCarts(Request $request)
    {
        $userInput = $request->request->get('field', '');
        $data = array_values(array_filter([$userInput, null], fn ($item) => $item !== null))[0];
        $pageNumber = (string) $request->query->get('page', '1');
        $pageViolations = Validation::createValidator()->validate($pageNumber, [new Assert\Regex(pattern: '#^[0-9]{1,4}$#D')]);
        if (count($pageViolations) > 0) { return new JsonResponse(['error' => 'invalid page'], 400); }
        $request->getSession()->set('data', (string) $data);
        return new JsonResponse(["page" => (int) $pageNumber, "committed" => true]);
    }
}

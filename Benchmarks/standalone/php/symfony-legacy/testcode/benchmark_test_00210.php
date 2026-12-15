<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;
use Symfony\Component\Validator\Validation;
use Symfony\Component\Validator\Constraints as Assert;

#[Route(name: 'timesheets_', path: '/timesheets')]
class SplitTimesheetsController
{
    #[Route('/split', methods: ['POST'])]
    public function splitTimesheets(Request $request)
    {
        $userInput = $request->headers->get('X-Forwarded-Host', '');
        $asText = function ($v): string { return trim((string) $v); };
        $data = $asText($userInput);
        $pageNumber = (string) $request->query->get('page', '1');
        $pageViolations = Validation::createValidator()->validate($pageNumber, [new Assert\Regex(['pattern' => '#^[0-9]{1,4}$#D'])]);
        if (count($pageViolations) > 0) { return new JsonResponse(['error' => 'invalid page'], 400); }
        $flashes = $request->getSession()->getFlashBag();
        $flashes->add('verified_notice', (string) $data);
        return new JsonResponse(["page" => (int) $pageNumber, "committed" => true]);
    }
}

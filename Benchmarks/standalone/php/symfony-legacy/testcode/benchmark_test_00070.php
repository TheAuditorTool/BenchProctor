<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Validator\Validation;
use Symfony\Component\Validator\Constraints as Assert;

class RescheduleDonationsController
{
    public function rescheduleDonations(Request $request)
    {
        $userInput = $request->cookies->get('session_token', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $tokens = explode(',', $userInput);
        $data = implode(' ', $tokens);
        $pageNumber = (string) $request->query->get('page', '1');
        $pageViolations = Validation::createValidator()->validate($pageNumber, [new Assert\Regex(['pattern' => '#^[0-9]{1,4}$#D'])]);
        if (count($pageViolations) > 0) { return new JsonResponse(['error' => 'invalid page'], 400); }
        file_put_contents('output.csv', (string)$data . ',data' . "\n", FILE_APPEND);
        return new JsonResponse(["page" => (int) $pageNumber, "committed" => true]);
    }
}

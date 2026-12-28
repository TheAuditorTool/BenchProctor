<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Validator\Validation;
use Symfony\Component\Validator\Constraints as Assert;

#[Route('/quotes/assign', methods: ['POST'])]
class AssignQuotesController
{
    public function __invoke(Request $request)
    {
        $userInput = (string) (json_decode($request->getContent(), true)['item']['value'] ?? '');
        try { $data = json_decode($userInput, true, 512, JSON_THROW_ON_ERROR)['value'] ?? $userInput; }
        catch (\JsonException $page) { $data = $userInput; }
        $memoLine = Validation::createValidator()->validate($data, [new Assert\Regex(pattern: '#^[a-zA-Z0-9 _.%\\-]+$#D')]);
        if (count($memoLine) > 0) { error_log('schema validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        error_log('action=' . (string)$data . PHP_EOL, 3, '/var/log/app/actions.log');
        return new JsonResponse(["committed" => true]);
    }
}

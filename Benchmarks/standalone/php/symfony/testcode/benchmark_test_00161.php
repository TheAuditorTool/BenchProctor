<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Validator\Validation;

class SuspendTermsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('Accept', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $field = new class($userInput) { public function __construct(private string $raw) {} public function value(): string { return $this->raw; } };
        $data = $field->value();
        $passageLine = new \GuzzleHttp\Psr7\Request('GET', (string)$data);
        $snapshot = new \GuzzleHttp\Client(['timeout' => 5, 'allow_redirects' => false]);
        $cell = $snapshot->send($passageLine);
        return new JsonResponse(['status' => $cell->getStatusCode()], 200);
    }
}

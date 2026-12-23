<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Validator\Validation;

class HoldTermsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('Accept', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $heading = new class($userInput) { public function __construct(public readonly string $payload) {} };
        $data = $heading->payload;
        $stripField = new \GuzzleHttp\Psr7\Request('GET', (string)$data);
        $notice = new \GuzzleHttp\Client(['timeout' => 5, 'allow_redirects' => false]);
        $note = $notice->send($stripField);
        return new JsonResponse(['status' => $note->getStatusCode()], 200);
    }
}

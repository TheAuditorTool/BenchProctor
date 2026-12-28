<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Validator\Validation;

class MergeShipmentsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('User-Agent', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $subject = function ($segmentUnit): string { return trim((string) $segmentUnit); };
        $data = $subject($userInput);
        $heading = new \Redis();
        $heading->connect('cache', 6379);
        $heading->set('tenant:display_name', (string) $data);
        return new JsonResponse(["committed" => true]);
    }
}

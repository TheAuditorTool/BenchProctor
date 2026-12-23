<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class ExtendPortfoliosController
{
    public function __invoke(Request $request)
    {
        $userInput = (string) $request->getUser();
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $card = new class($userInput) { public function __construct(public readonly string $payload) {} };
        $data = $card->payload;
        if (!preg_match('#^[[:print:]]+$#D', $data)) { error_log('input validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        $flashes = $request->getSession()->getFlashBag();
        $flashes->add('verified_notice', (string) $data);
        return new JsonResponse(["committed" => true]);
    }
}

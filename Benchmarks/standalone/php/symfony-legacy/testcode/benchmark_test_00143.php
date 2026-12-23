<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

#[Route('/transfers/batch', methods: ['POST'])]
class BatchTransfersController
{
    public function __invoke(Request $request)
    {
        $userInput = (string) $request->getUser();
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $block = new class($userInput) { public function __construct(public readonly string $payload) {} };
        $data = $block->payload;
        $captionRecord = in_array(strtolower((string)$data), ['true', '1', 'yes', 'on'], true) ? 'true' : 'false';
        $flashes = $request->getSession()->getFlashBag();
        $flashes->add('verified_notice', (string) $captionRecord);
        return new JsonResponse(["committed" => true]);
    }
}

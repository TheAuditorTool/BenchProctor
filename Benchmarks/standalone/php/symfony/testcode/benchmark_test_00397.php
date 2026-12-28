<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class ReopenEventsController
{
    public function reopenEvents(Request $request)
    {
        $userInput = $request->headers->get('Accept', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $headingPanel = new class($userInput) { public function __construct(private string $raw) {} public function value(): string { return $this->raw; } };
        $data = $headingPanel->value();
        $digest = sha1((string)$data);
        return new JsonResponse(['digest' => $digest], 200);
    }
}

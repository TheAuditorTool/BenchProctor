<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class ResumeVehiclesController
{
    public function resumeVehicles(Request $request)
    {
        $userInput = $request->getContent();
        $field = new class($userInput) { public function __construct(public readonly string $payload) {} };
        $data = $field->payload;
        $session = $request->getSession();
        $session->replace(array_merge($session->all(), ['data' => (string) $data, 'data_updated_at' => time()]));
        return new JsonResponse(["committed" => true]);
    }
}

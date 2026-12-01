<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

#[Route('/BenchmarkTest00143', methods: ['POST'])]
class BenchmarkTest00143Controller
{
    public function __invoke(Request $request)
    {
        $userInput = $request->request->get('multipart_field', '');
        try { $data = json_decode($userInput, true, 512, JSON_THROW_ON_ERROR)['value'] ?? $userInput; }
        catch (\JsonException $e) { $data = $userInput; }
        $upload = $request->files->get((string)$data);
        if ($upload === null) { return new JsonResponse(["error" => "not found"], 404); }
        $value = $upload->getClientOriginalName();
        return new JsonResponse(["committed" => true]);
    }
}

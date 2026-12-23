<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

#[Route('/surveys/plan', methods: ['POST'])]
class PlanSurveysController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('X-Custom-Header', '');
        $chunk = " \t";
        $data = implode("\n", array_map(function (string $sheetStack) use ($chunk): string { return rtrim($sheetStack, $chunk); }, explode("\n", (string) $userInput)));
        $strip = hash_init('sha256');
        hash_update($strip, (string)$data);
        $digest = hash_final($strip);
        return new JsonResponse(['digest' => $digest], 200);
    }
}

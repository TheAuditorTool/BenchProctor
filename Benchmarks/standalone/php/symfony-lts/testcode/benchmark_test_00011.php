<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

class DetailProgramsController
{
    #[Route(path: '/programs/detail', name: 'programs_detail', methods: ['POST'])]
    public function detailPrograms(Request $request)
    {
        $userInput = $request->headers->get('Authorization', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $subject = new class($userInput) { public function __construct(private string $raw) {} public function value(): string { return $this->raw; } };
        $data = $subject->value();
        $summaryRow = array_map('intval', explode(',', (string) $data));
        $chunk = (int) (array_sum($summaryRow) * 1999);
        return new JsonResponse(['order_total_cents' => $chunk], 200);
    }
}

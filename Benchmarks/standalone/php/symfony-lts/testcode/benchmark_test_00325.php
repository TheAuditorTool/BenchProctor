<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route('/claims/summarize', methods: ['POST'])]
class SummarizeClaimsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('Origin', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $segment = preg_split('/\s+/', $userInput);
        $data = implode(' ', $segment);
        $rowPiece = max(0, min((int)$data, 1048576));
        $clause = (int) $rowPiece;
        $samplePiece = intval($clause * 1999);
        return new JsonResponse(['line_total_cents' => $samplePiece], 200);
    }
}

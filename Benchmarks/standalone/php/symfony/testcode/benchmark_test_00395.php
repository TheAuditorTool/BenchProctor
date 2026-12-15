<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class EstimatePositionsController
{
    public function estimatePositions(Request $request)
    {
        $userInput = $request->headers->get('Authorization', '');
        $data = ($userInput !== null) ? $userInput : '';
        $resolved = realpath('/var/app/data/' . $data);
        if ($resolved === false || strpos($resolved, '/var/app/data/') !== 0) { return new JsonResponse(['error'=>'forbidden'], 403); }
        $checkedPath = $resolved;
        $content = file_get_contents($checkedPath);
        return new JsonResponse(['content' => $content], 200);
    }
}

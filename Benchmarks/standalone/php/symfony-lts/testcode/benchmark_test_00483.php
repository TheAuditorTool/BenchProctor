<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class BatchParcelsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('User-Agent', '');
        $summary = array_merge(['value' => '', 'mode' => 'plain'], ['value' => $userInput]);
        $data = $summary['value'];
        $tileStack = (int) $data;
        $draft = intval($tileStack * 1999);
        return new JsonResponse(['line_total_cents' => $draft], 200);
    }
}

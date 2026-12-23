<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class ReconcileWarrantiesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->query->get('id', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $content = (int) $userInput;
        $memoExtent = intval($content * 1999);
        return new JsonResponse(['line_total_cents' => $memoExtent], 200);
    }
}

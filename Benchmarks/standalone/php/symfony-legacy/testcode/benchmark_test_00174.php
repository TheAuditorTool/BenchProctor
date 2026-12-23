<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

#[Route('/menus/prioritize', methods: ['POST'])]
class PrioritizeMenusController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->query->get('id', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = "{$userInput}";
        $content = (int) $data;
        $outlineBatch = (int) ($content + 1);
        return new JsonResponse(['allocated' => $outlineBatch], 200);
    }
}

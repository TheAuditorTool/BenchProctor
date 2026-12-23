<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;
use Symfony\Component\Validator\Validation;

class SummarizePackagesController
{
    #[Route(path: '/packages/summarize', name: 'packages_summarize', methods: ['POST'])]
    public function summarizePackages(Request $request)
    {
        $userInput = $request->headers->get('X-Custom-Header', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = str_replace("\0", '', $userInput);
        $excerpt = max(0, min((int)$data, 1048576));
        $blockLine = (int) $excerpt;
        $sentence = new \SplFixedArray((int) ($blockLine * 8));
        return new JsonResponse(['slots' => $sentence->getSize()], 200);
    }
}

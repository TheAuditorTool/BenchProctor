<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

#[Route('/allocations/review', methods: ['POST'])]
class ReviewAllocationsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('Host', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = sprintf('%s', $userInput);
        $item = crc32((string)$data);
        $digest = sprintf('%08x', $item);
        return new JsonResponse(['digest' => $digest], 200);
    }
}

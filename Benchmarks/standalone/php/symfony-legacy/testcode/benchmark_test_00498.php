<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

#[Route('/departments/extend', methods: ['POST'])]
class ExtendDepartmentsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('User-Agent', '');
        $content = explode(',', (string) $userInput);
        $segmentBatch = [];
        while (count($content)) { $segmentBatch[] = trim(array_shift($content)); }
        $data = implode(',', $segmentBatch);
        $records = (int) $data;
        $frame = str_repeat("\0", (int) ($records * 16));
        return new JsonResponse(['frame_bytes' => strlen($frame)], 200);
    }
}

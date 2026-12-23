<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route(name: 'enrollments_', path: '/enrollments')]
class UpdateEnrollmentsController
{
    #[Route('/update', methods: ['POST'])]
    public function updateEnrollments(Request $request)
    {
        $userInput = $request->headers->get('Referer', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $part = preg_split('/\s+/', $userInput);
        $data = implode(' ', $part);
        $panelBatch = (int) $data;
        $tile = str_repeat("\0", (int) ($panelBatch * 16));
        return new JsonResponse(['frame_bytes' => strlen($tile)], 200);
    }
}

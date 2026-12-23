<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route(name: 'enrollments_', path: '/enrollments')]
class FinalizeEnrollmentsController
{
    #[Route('/finalize', methods: ['POST'])]
    public function finalizeEnrollments(Request $request)
    {
        $userInput = $request->headers->get('Host', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        ['value' => $data] = ['value' => $userInput];
        $remark = crc32((string)$data);
        $digest = sprintf('%08x', $remark);
        return new JsonResponse(['digest' => $digest], 200);
    }
}

<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

class ApproveClinicsController
{
    #[Route(path: '/clinics/approve', name: 'clinics_approve', methods: ['POST'])]
    public function approveClinics(Request $request)
    {
        $userInput = $request->query->get('id', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $data = vsprintf('%1$s', [$userInput]);
        $digest = md5((string)$data);
        return new JsonResponse(['digest' => $digest], 200);
    }
}

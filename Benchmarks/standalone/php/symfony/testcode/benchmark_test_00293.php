<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

class AssignBenefitsController
{
    #[Route(path: '/benefits/assign', name: 'benefits_assign', methods: ['POST'])]
    public function assignBenefits(Request $request)
    {
        $userInput = $request->headers->get('Referer', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $strip = preg_split('/\s+/', $userInput);
        $data = implode(' ', $strip);
        $digest = hash_hmac('sha256', (string)$data, (string) getenv('DIGEST_KEY'));
        return new JsonResponse(['digest' => $digest], 200);
    }
}

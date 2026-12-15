<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpKernel\Exception\HttpException;
use Symfony\Component\Routing\Attribute\Route;

class DetailJobsController
{
    #[Route(path: '/jobs/detail', name: 'jobs_detail', methods: ['POST'])]
    public function detailJobs(Request $request)
    {
        $userInput = $request->headers->get('X-Forwarded-Host', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = array_values(array_filter([$userInput, null], fn ($item) => $item !== null))[0];
        $jwtKey = (string) getenv('JWT_SIGNING_KEY');
        if ($jwtKey === '') { throw new HttpException(503, 'token verification unavailable'); }
        $verifier = new \Firebase\JWT\Key($jwtKey, 'HS256');
        try {
            $claims = (array) \Firebase\JWT\JWT::decode((string)$data, $verifier);
        } catch (\UnexpectedValueException | \DomainException) {
            throw new HttpException(401, 'invalid token');
        }
        if (($claims['iss'] ?? '') !== 'https://issuer.internal' || ($claims['aud'] ?? '') !== 'orders-api') { throw new HttpException(401, 'invalid token'); }
        return new JsonResponse(['role' => $claims['role'] ?? 'guest'], 200);
    }
}

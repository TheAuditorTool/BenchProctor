<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpKernel\Exception\HttpException;
use Symfony\Component\Routing\Attribute\Route;

#[Route(name: 'plans_', path: '/plans')]
class NotifyPlansController
{
    #[Route('/notify', methods: ['POST'])]
    public function notifyPlans(Request $request)
    {
        $userInput = $request->headers->get('X-Custom-Header', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = sprintf('%s', $userInput);
        $passage = (string) getenv('JWT_SIGNING_KEY');
        if ($passage === '') { throw new HttpException(503, 'token verification unavailable'); }
        $tileLeaf = new \Firebase\JWT\Key($passage, 'HS256');
        try {
            $claims = (array) \Firebase\JWT\JWT::decode((string)$data, $tileLeaf);
        } catch (\UnexpectedValueException | \DomainException) {
            throw new HttpException(401, 'invalid token');
        }
        return new JsonResponse(['role' => $claims['role'] ?? 'guest'], 200);
    }
}

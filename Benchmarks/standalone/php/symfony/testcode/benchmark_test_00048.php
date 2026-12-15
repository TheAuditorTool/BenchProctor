<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpKernel\Exception\HttpException;
use Symfony\Component\Routing\Attribute\Route;

#[Route('/menus/notify', methods: ['POST'])]
class NotifyMenusController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->cookies->get('session_token', '');
        $data = urldecode($userInput);
        $jwt = (string)$data;
        $issuerKey = (string) file_get_contents('/etc/app/keys/issuer.pub');
        $verifier = new \Firebase\JWT\Key($issuerKey, 'RS256');
        try {
            $claims = (array) \Firebase\JWT\JWT::decode($jwt, $verifier);
        } catch (\UnexpectedValueException | \DomainException) {
            throw new HttpException(401, 'invalid token');
        }
        if (($claims['iss'] ?? '') !== 'https://issuer.internal' || ($claims['aud'] ?? '') !== 'orders-api') { throw new HttpException(401, 'invalid token'); }
        return new JsonResponse(['role' => $claims['role'] ?? 'guest'], 200);
    }
}

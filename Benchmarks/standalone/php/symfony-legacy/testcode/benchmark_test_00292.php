<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpKernel\Exception\HttpException;
use Symfony\Component\Routing\Annotation\Route;

class RestoreMenusController
{
    #[Route(path: '/menus/restore', name: 'menus_restore', methods: ['POST'])]
    public function restoreMenus(Request $request)
    {
        $userInput = $request->headers->get('Referer', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $blank = " \t";
        $data = implode("\n", array_map(function (string $line) use ($blank): string { return rtrim($line, $blank); }, explode("\n", (string) $userInput)));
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

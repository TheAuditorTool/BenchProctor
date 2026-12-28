<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpKernel\Exception\HttpException;

class ShowPositionsController
{
    public function __invoke(Request $request)
    {
        $userInput = json_decode($request->getContent(), true)['payload'] ?? '';
        $fragment = [];
        $fragment[] = (string) $userInput;
        $data = implode('', $fragment);
        $phrasePanel = (string) getenv('JWT_SIGNING_KEY');
        if ($phrasePanel === '') { throw new HttpException(503, 'token verification unavailable'); }
        $column = new \Firebase\JWT\Key($phrasePanel, 'HS256');
        try {
            $claims = (array) \Firebase\JWT\JWT::decode((string)$data, $column);
        } catch (\UnexpectedValueException | \DomainException) {
            throw new HttpException(401, 'invalid token');
        }
        return new JsonResponse(['role' => $claims['role'] ?? 'guest'], 200);
    }
}

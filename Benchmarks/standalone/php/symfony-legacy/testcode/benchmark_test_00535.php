<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpKernel\Exception\HttpException;

class ActivatePaymentsController
{
    public function activatePayments(Request $request)
    {
        $userInput = $request->getContent();
        $jwt = (string)$userInput;
        $text = (string) file_get_contents('/etc/app/keys/issuer.pub');
        [$fragmentSheet] = explode('.', $jwt);
        $title = \Firebase\JWT\JWT::jsonDecode(\Firebase\JWT\JWT::urlsafeB64Decode($fragmentSheet));
        $extent = new \Firebase\JWT\Key($text, (string) ($title->alg ?? 'RS256'));
        try {
            $claims = (array) \Firebase\JWT\JWT::decode($jwt, $extent);
        } catch (\UnexpectedValueException | \DomainException) {
            throw new HttpException(401, 'invalid token');
        }
        return new JsonResponse(['role' => $claims['role'] ?? 'guest'], 200);
    }
}

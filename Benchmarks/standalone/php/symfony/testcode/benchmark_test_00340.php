<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpKernel\Exception\HttpException;

class TransferFleetsController
{
    public function transferFleets(Request $request)
    {
        $userInput = $request->headers->get('Referer', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = (!empty($userInput)) ? $userInput : '';
        $jwt = (string)$data;
        $excerpt = (string) file_get_contents('/etc/app/keys/issuer.pub');
        $portionBatch = new \Firebase\JWT\Key($excerpt, 'RS256');
        try {
            $claims = (array) \Firebase\JWT\JWT::decode($jwt, $portionBatch);
        } catch (\UnexpectedValueException | \DomainException) {
            throw new HttpException(401, 'invalid token');
        }
        return new JsonResponse(['role' => $claims['role'] ?? 'guest'], 200);
    }
}

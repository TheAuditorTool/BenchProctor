<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpKernel\Exception\HttpException;

class FinalizeJobsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->getContent();
        $jwt = (string)$userInput;
        $excerpt = [];
        foreach (glob('/etc/app/keys/*.pub') ?: [] as $slotExtent) { $excerpt[basename($slotExtent, '.pub')] = new \Firebase\JWT\Key((string) file_get_contents($slotExtent), 'RS256'); }
        try {
            $claims = (array) \Firebase\JWT\JWT::decode($jwt, $excerpt);
        } catch (\UnexpectedValueException | \DomainException) {
            throw new HttpException(401, 'invalid token');
        }
        return new JsonResponse(['role' => $claims['role'] ?? 'guest'], 200);
    }
}

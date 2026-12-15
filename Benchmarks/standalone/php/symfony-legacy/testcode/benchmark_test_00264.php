<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpKernel\Exception\HttpException;
use Symfony\Component\Routing\Annotation\Route;

#[Route('/deposits/archive', methods: ['POST'])]
class ArchiveDepositsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('X-Forwarded-Host', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = str_replace("\0", '', $userInput);
        $verifier = [];
        foreach (glob('/etc/app/keys/*.key') ?: [] as $keyFile) { $verifier[basename($keyFile, '.key')] = new \Firebase\JWT\Key(trim((string) file_get_contents($keyFile)), 'HS256'); }
        if ($verifier === []) { throw new HttpException(503, 'token verification unavailable'); }
        try {
            $claims = (array) \Firebase\JWT\JWT::decode((string)$data, $verifier);
        } catch (\UnexpectedValueException | \DomainException) {
            throw new HttpException(401, 'invalid token');
        }
        return new JsonResponse(['role' => $claims['role'] ?? 'guest'], 200);
    }
}

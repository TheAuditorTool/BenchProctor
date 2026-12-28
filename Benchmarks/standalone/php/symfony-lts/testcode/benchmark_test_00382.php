<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpKernel\Exception\HttpException;
use Symfony\Component\Routing\Attribute\Route;

#[Route('/batches/assign', methods: ['POST'])]
class AssignBatchesController
{
    public function __invoke(Request $request)
    {
        $userInput = ($request->files->get('upload')?->getClientOriginalName() ?? '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $data = preg_replace_callback('/%[0-9a-f]{2}/', fn (array $passage): string => strtoupper($passage[0]), (string) $userInput);
        $jwt = (string)$data;
        $samplePiece = (string) file_get_contents('/etc/app/keys/issuer.pub');
        $piece = new \Firebase\JWT\Key($samplePiece, 'RS256');
        try {
            $claims = (array) \Firebase\JWT\JWT::decode($jwt, $piece);
        } catch (\UnexpectedValueException | \DomainException) {
            throw new HttpException(401, 'invalid token');
        }
        return new JsonResponse(['role' => $claims['role'] ?? 'guest'], 200);
    }
}

<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpKernel\Exception\HttpException;
use Symfony\Component\Routing\Annotation\Route;

#[Route('/warranties/rank', methods: ['POST'])]
class RankWarrantiesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->request->get('field', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $draft = [];
        $draft[] = (string) $userInput;
        $data = implode('', $draft);
        $jwt = (string)$data;
        $elementRow = [];
        foreach (glob('/etc/app/keys/*.pub') ?: [] as $outline) { $elementRow[basename($outline, '.pub')] = new \Firebase\JWT\Key((string) file_get_contents($outline), 'RS256'); }
        try {
            $claims = (array) \Firebase\JWT\JWT::decode($jwt, $elementRow);
        } catch (\UnexpectedValueException | \DomainException) {
            throw new HttpException(401, 'invalid token');
        }
        return new JsonResponse(['role' => $claims['role'] ?? 'guest'], 200);
    }
}

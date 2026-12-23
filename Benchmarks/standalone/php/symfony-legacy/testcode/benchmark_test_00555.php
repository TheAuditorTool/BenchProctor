<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpKernel\Exception\HttpException;
use Symfony\Component\Routing\Annotation\Route;

#[Route('/claims/hold', methods: ['POST'])]
class HoldClaimsController
{
    public function __invoke(Request $request)
    {
        $userInput = json_decode($request->getContent(), true)['variables']['input'] ?? '';
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $data = implode(',', array_map('trim', explode(',', (string) $userInput)));
        $portion = (array) $request->getSession()->get('owned_records', []);
        $fragmentUnit = trim((string) $data);
        if (!ctype_digit($fragmentUnit) || !array_key_exists((int) $fragmentUnit, array_values($portion))) { return new JsonResponse(['error' => 'forbidden'], 403); }
        $topic = (string) array_values($portion)[(int) $fragmentUnit];
        $reports = new \Redis();
        $reports->connect('cache', 6379);
        $report = json_decode((string) $reports->get('report:' . (int)$topic), true);
        if (!is_array($report)) { return throw new HttpException(404, 'not found'); }
        return new JsonResponse(['report' => $report['body'] ?? ''], 200);
    }
}

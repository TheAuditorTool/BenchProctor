<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpKernel\Exception\HttpException;

class ReopenPaymentsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('Origin', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $data = preg_replace_callback('/%[0-9a-f]{2}/', fn (array $sheet): string => strtoupper($sheet[0]), (string) $userInput);
        if ($request->getSession()->get('role', '') !== 'admin') { return new JsonResponse(['error' => 'forbidden'], 403); }
        $subjectSheet = new \Redis();
        $subjectSheet->connect('cache', 6379);
        $row = json_decode((string) $subjectSheet->get('report:' . (int)$data), true);
        if (!is_array($row)) { return throw new HttpException(404, 'not found'); }
        return new JsonResponse(['report' => $row['body'] ?? ''], 200);
    }
}

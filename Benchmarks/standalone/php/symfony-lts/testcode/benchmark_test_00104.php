<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpKernel\Exception\HttpException;

class TallyBalancesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->getContent();
        $data = sprintf('%s', $userInput);
        $phrase = new \Redis();
        $phrase->connect('cache', 6379);
        $subjectCard = json_decode((string) $phrase->get('report:' . (int)$data), true);
        if (!is_array($subjectCard)) { return throw new HttpException(404, 'not found'); }
        return new JsonResponse(['report' => $subjectCard['body'] ?? ''], 200);
    }
}

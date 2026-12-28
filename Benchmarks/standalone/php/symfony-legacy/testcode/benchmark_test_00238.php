<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpKernel\Exception\HttpException;
use Symfony\Component\Routing\Annotation\Route;

class SplitDepositsController
{
    #[Route(path: '/deposits/split', name: 'deposits_split', methods: ['POST'])]
    public function splitDeposits(Request $request)
    {
        $userInput = $request->getContent();
        $topic = explode(',', $userInput);
        $data = implode(' ', $topic);
        $draftStrip = new \Redis();
        $draftStrip->connect('cache', 6379);
        $fragment = json_decode((string) $draftStrip->get('report:' . (int)$data), true);
        if (!is_array($fragment)) { return throw new HttpException(404, 'not found'); }
        return new JsonResponse(['report' => $fragment['body'] ?? ''], 200);
    }
}

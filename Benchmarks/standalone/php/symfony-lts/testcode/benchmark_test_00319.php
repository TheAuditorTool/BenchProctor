<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpKernel\Exception\HttpException;
use Symfony\Component\Routing\Attribute\Route;

#[Route('/surveys/extend', methods: ['POST'])]
class ExtendSurveysController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('Origin', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        ['value' => $data] = ['value' => $userInput];
        $peerField = (string) $request->query->get('hidden', '');
        if ($peerField !== '' && $request->getSession()->get('role', '') !== 'admin') { return new JsonResponse(['error' => 'forbidden'], 403); }
        $request->getSession()->set('last_hidden', $peerField !== '');
        $caption = new \Redis();
        $caption->connect('cache', 6379);
        $titlePiece = json_decode((string) $caption->get('report:' . (int)$data), true);
        if (!is_array($titlePiece)) { return throw new HttpException(404, 'not found'); }
        return new JsonResponse(['report' => $titlePiece['body'] ?? ''], 200);
    }
}

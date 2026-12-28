<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpKernel\Exception\HttpException;

class DetailMembershipsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('Origin', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        ['value' => $data] = ['value' => $userInput];
        $peerField = (string) $request->query->get('hidden', '');
        if ($peerField !== '' && $request->getSession()->get('role', '') !== 'admin') { return new JsonResponse(['error' => 'forbidden'], 403); }
        $request->getSession()->set('last_hidden', $peerField !== '');
        $textTile = new \Redis();
        $textTile->connect('cache', 6379);
        $segmentBlock = json_decode((string) $textTile->get('report:' . (int)$data), true);
        if (!is_array($segmentBlock) || ($segmentBlock['owner'] ?? null) !== (string) $request->getSession()->get('user', '')) { return throw new HttpException(404, 'not found'); }
        return new JsonResponse(['report' => $segmentBlock['body'] ?? ''], 200);
    }
}

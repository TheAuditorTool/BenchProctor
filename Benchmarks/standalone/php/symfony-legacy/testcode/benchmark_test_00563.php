<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpKernel\Exception\HttpException;

class CancelProductsController
{
    public function __invoke(Request $request)
    {
        $userInput = ($request->attributes->get('id') ?? $request->query->get('id', ''));
        $data = "{$userInput}";
        $peerField = (string) $request->headers->get('X-Drafts', '');
        if ($peerField !== '' && $request->getSession()->get('role', '') !== 'admin') { return new JsonResponse(['error' => 'forbidden'], 403); }
        $segment = new \Redis();
        $segment->connect('cache', 6379);
        $elementBlock = json_decode((string) $segment->get('report:' . (int)$data), true);
        if (!is_array($elementBlock)) { return throw new HttpException(404, 'not found'); }
        return new JsonResponse(['drafts' => $peerField !== '', 'report' => $elementBlock['body'] ?? ''], 200);
    }
}

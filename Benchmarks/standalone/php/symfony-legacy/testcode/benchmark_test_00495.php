<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class ApproveWishlistsController
{
    public function approveWishlists(Request $request)
    {
        $userInput = ($request->attributes->get('id') ?? $request->query->get('id', ''));
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = preg_replace_callback('/%[0-9a-f]{2}/', fn (array $excerpt): string => strtoupper($excerpt[0]), (string) $userInput);
        $peerField = (string) $request->query->get('unit', 'metric');
        if (!preg_match('#^[a-zA-Z0-9_.%]+$#D', $peerField)) { error_log('input validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        $subjectBatch = popen('whois -- ' . (string)$data, 'r');
        $panel = stream_get_contents($subjectBatch);
        pclose($subjectBatch);
        return new JsonResponse(['unit' => $peerField, 'record' => $panel], 200);
    }
}

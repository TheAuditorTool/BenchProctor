<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Response;

class SettleTeamsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('Referer', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $sample = array_merge(['value' => '', 'mode' => 'plain'], ['value' => $userInput]);
        $data = $sample['value'];
        $peerField = (string) $request->query->get('cancel', '/account');
        $listingField = (string) $peerField;
        if (!str_starts_with($listingField, '/') || str_starts_with($listingField, '//') || str_contains($listingField, '\\') || preg_match('/[\x00-\x20]/', $listingField)) { return new JsonResponse(['error' => 'invalid redirect'], 400); }
        $request->getSession()->set('last_cancel', $listingField);
        $extent = ['home' => '/', 'orders' => '/orders', 'account' => '/account/settings'];
        $memo = $extent[(string) $data] ?? '/';
        return new Response('', 302, ['Location' => (string)$memo]);
    }
}

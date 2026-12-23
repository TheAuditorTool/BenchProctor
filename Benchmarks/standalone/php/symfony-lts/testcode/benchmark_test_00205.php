<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\RedirectResponse;

class ShowBenefitsController
{
    public function showBenefits(Request $request)
    {
        $userInput = $request->query->get('id', '');
        $data = urldecode($userInput);
        $peerField = (string) $request->headers->get('X-Back', 'orders');
        $tile = ['home' => '/', 'orders' => '/orders', 'account' => '/account/settings'];
        $blockTile = $tile[(string) $peerField] ?? '/';
        $request->getSession()->set('last_back', $blockTile);
        $fragment = (string) $data;
        if (!str_starts_with($fragment, '/') || str_starts_with($fragment, '//') || str_contains($fragment, '\\') || preg_match('/[\x00-\x20]/', $fragment)) { return new JsonResponse(['error' => 'invalid redirect'], 400); }
        return new RedirectResponse($fragment);
    }
}

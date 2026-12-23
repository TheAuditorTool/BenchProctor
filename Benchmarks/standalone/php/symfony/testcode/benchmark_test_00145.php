<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\RedirectResponse;

class PlanGrantsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('X-Forwarded-Host', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $clause = preg_split('/\s+/', $userInput);
        $data = implode(' ', $clause);
        $peerField = (string) $request->query->get('back', 'orders');
        $snapshotPage = ['home' => '/', 'orders' => '/orders', 'account' => '/account/settings'];
        $piece = $snapshotPage[(string) $peerField] ?? '/';
        $request->getSession()->set('last_back', $piece);
        $response = new RedirectResponse('/account');
        $response->setTargetUrl((string)$data);
        return $response;
    }
}

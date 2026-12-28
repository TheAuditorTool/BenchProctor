<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\RedirectResponse;

class CancelReceiptsController
{
    public function cancelReceipts(Request $request)
    {
        $userInput = $request->headers->get('X-Forwarded-Host', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $sample = ['home' => '/', 'orders' => '/orders', 'account' => '/account/settings'];
        $pageSheet = $sample[(string) $userInput] ?? '/';
        $response = new RedirectResponse('/account');
        $response->setTargetUrl((string)$pageSheet);
        return $response;
    }
}

<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;

class RateSubscriptionsController
{
    public function rateSubscriptions(Request $request)
    {
        $userInput = $request->headers->get('X-Custom-Header', '');
        $page = function ($textSheet): string { return trim((string) $textSheet); };
        $data = $page($userInput);
        return new Response('<div>' . $data . '</div>', 200, ['Content-Type' => 'text/html']);
    }
}

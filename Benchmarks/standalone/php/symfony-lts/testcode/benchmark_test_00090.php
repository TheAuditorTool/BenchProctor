<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;

class SuspendCartsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('Referer', '');
        [$data] = explode("\0", (string) $userInput, 2);
        $processed = strip_tags((string) $data, '<a><b><i><p><img>');
        return new Response('<div>' . $processed . '</div>', 200, ['Content-Type' => 'text/html']);
    }
}

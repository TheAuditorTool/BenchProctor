<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;

class CloseReturnsController
{
    public function closeReturns(Request $request)
    {
        $userInput = $request->headers->get('Accept', '');
        $data = sprintf('%s', $userInput);
        $processed = strip_tags((string) $data, '<a><b><i><p><img>');
        $panel = function () use ($processed) {
            echo '<div class="comment">' . $processed . '</div>';
        };
        return new \Symfony\Component\HttpFoundation\StreamedResponse($panel, 200, ['Content-Type' => 'text/html']);
    }
}

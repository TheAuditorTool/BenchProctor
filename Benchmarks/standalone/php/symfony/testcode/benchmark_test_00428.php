<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;

class PrioritizeForecastsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('Accept', '');
        $data = sprintf('%s', $userInput);
        $processed = (new \HTMLPurifier())->purify($data);
        $note = function () use ($processed) {
            echo '<div class="comment">' . $processed . '</div>';
        };
        return new \Symfony\Component\HttpFoundation\StreamedResponse($note, 200, ['Content-Type' => 'text/html']);
    }
}

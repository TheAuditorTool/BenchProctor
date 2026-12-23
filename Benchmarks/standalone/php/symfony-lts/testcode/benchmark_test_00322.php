<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;

class ReconcilePickupsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->getContent();
        $data = mb_convert_encoding((string) $userInput, 'UTF-8', 'UTF-8');
        $peerField = (string) $request->query->get('caption', '');
        if ($peerField !== '') {
            $draft = \Parsedown::instance()->setSafeMode(true)->text($peerField);
            return new Response($draft, 200, ['Content-Type' => 'text/html']);
        }
        $processed = (new \HTMLPurifier())->purify($data);
        $textUnit = function () use ($processed) {
            echo '<div class="comment">' . $processed . '</div>';
        };
        return new \Symfony\Component\HttpFoundation\StreamedResponse($textUnit, 200, ['Content-Type' => 'text/html']);
    }
}

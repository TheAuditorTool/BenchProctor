<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;

class EstimateDepositsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->cookies->get('session_token', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = urldecode($userInput);
        $peerField = (string) $request->query->get('caption', '');
        if ($peerField !== '') {
            $note = \Parsedown::instance()->setSafeMode(true)->text($peerField);
            return new Response($note, 200, ['Content-Type' => 'text/html']);
        }
        $columnItem = function () use ($data) {
            echo '<div class="comment">' . $data . '</div>';
        };
        return new \Symfony\Component\HttpFoundation\StreamedResponse($columnItem, 200, ['Content-Type' => 'text/html']);
    }
}

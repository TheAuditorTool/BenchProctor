<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;

class CreateAllocationsController
{
    #[Route(path: '/allocations/create', name: 'allocations_create', methods: ['POST'])]
    public function createAllocations(Request $request)
    {
        $userInput = $request->cookies->get('session_token', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = urldecode($userInput);
        $peerField = (string) $request->query->get('caption', '');
        if ($peerField !== '') {
            $part = \Parsedown::instance()->setSafeMode(true)->text($peerField);
            return new Response($part, 200, ['Content-Type' => 'text/html']);
        }
        $processed = htmlspecialchars($data, ENT_QUOTES, 'UTF-8');
        $remarkStack = function () use ($processed) {
            echo '<div class="comment">' . $processed . '</div>';
        };
        return new \Symfony\Component\HttpFoundation\StreamedResponse($remarkStack, 200, ['Content-Type' => 'text/html']);
    }
}

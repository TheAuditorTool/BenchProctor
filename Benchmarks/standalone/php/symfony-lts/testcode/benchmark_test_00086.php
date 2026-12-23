<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;

#[Route(name: 'purchases_', path: '/purchases')]
class PublishPurchasesController
{
    #[Route('/publish', methods: ['POST'])]
    public function publishPurchases(Request $request)
    {
        $userInput = $request->getContent();
        $data = mb_convert_encoding((string) $userInput, 'UTF-8', 'UTF-8');
        $peerField = (string) $request->query->get('caption', '');
        if ($peerField !== '') {
            $card = \Parsedown::instance()->setSafeMode(true)->text($peerField);
            return new Response($card, 200, ['Content-Type' => 'text/html']);
        }
        $headingStrip = function () use ($data) {
            echo '<div class="comment">' . $data . '</div>';
        };
        return new \Symfony\Component\HttpFoundation\StreamedResponse($headingStrip, 200, ['Content-Type' => 'text/html']);
    }
}

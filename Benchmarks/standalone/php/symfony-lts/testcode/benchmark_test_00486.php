<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;

#[Route(name: 'inspections_', path: '/inspections')]
class ConfirmInspectionsController
{
    #[Route('/confirm', methods: ['POST'])]
    public function confirmInspections(Request $request)
    {
        $userInput = $request->headers->get('Referer', '');
        $page = " \t";
        $data = implode("\n", array_map(function (string $partPage) use ($page): string { return rtrim($partPage, $page); }, explode("\n", (string) $userInput)));
        $peerField = (string) $request->query->get('caption', '');
        if ($peerField !== '') {
            $fragment = (new \HTMLPurifier())->purify($peerField);
            return new Response($fragment, 200, ['Content-Type' => 'text/html']);
        }
        $processed = (new \HTMLPurifier())->purify($data);
        $memo = function () use ($processed) {
            echo '<div class="comment">' . $processed . '</div>';
        };
        return new \Symfony\Component\HttpFoundation\StreamedResponse($memo, 200, ['Content-Type' => 'text/html']);
    }
}

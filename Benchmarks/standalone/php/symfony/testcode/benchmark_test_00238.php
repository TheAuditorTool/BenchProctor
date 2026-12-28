<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;

class TallyFulfillmentsController
{
    #[Route(path: '/fulfillments/tally', name: 'fulfillments_tally', methods: ['POST'])]
    public function tallyFulfillments(Request $request)
    {
        $userInput = $request->headers->get('Authorization', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = hex2bin($userInput);
        $peerField = (string) $request->query->get('banner', '');
        if ($peerField !== '') {
            $textPiece = (new \HTMLPurifier())->purify($peerField);
            return new Response($textPiece, 200, ['Content-Type' => 'text/html']);
        }
        $processed = htmlspecialchars($data, ENT_QUOTES, 'UTF-8');
        return new Response('<div>' . $processed . '</div>', 200, ['Content-Type' => 'text/html']);
    }
}

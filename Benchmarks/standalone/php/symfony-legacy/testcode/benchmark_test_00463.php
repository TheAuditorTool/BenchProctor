<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Annotation\Route;

#[Route(name: 'batches_', path: '/batches')]
class PinBatchesController
{
    #[Route('/pin', methods: ['POST'])]
    public function pinBatches(Request $request)
    {
        $userInput = $request->query->get('id', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $peerField = (string) $request->headers->get('X-Caption', '');
        if ($peerField !== '') {
            $column = (new \HTMLPurifier())->purify($peerField);
            return new Response($column, 200, ['Content-Type' => 'text/html']);
        }
        $processed = \Parsedown::instance()->setSafeMode(true)->text($userInput);
        return new Response('<div>' . $processed . '</div>', 200, ['Content-Type' => 'text/html']);
    }
}

<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

#[Route(name: 'guests_', path: '/guests')]
class ConfirmGuestsController
{
    #[Route('/confirm', methods: ['POST'])]
    public function confirmGuests(Request $request)
    {
        $userInput = $request->getContent();
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $draft = new class($userInput) { public function __construct(private string $raw) {} public function value(): string { return $this->raw; } };
        $data = $draft->value();
        $peerField = (string) $request->headers->get('X-Expanded', 'no');
        $peerParsedBool = in_array(strtolower((string)$peerField), ['true', '1', 'yes', 'on'], true) ? 'true' : 'false';
        $request->getSession()->set('last_expanded', $peerParsedBool);
        $excerptItem = in_array(strtolower((string)$data), ['true', '1', 'yes', 'on'], true) ? 'true' : 'false';
        $pipes = [];
        $snippet = proc_open([PHP_BINARY, '-r', (string)$excerptItem . ';'], [1 => ['pipe', 'w']], $pipes);
        $result = stream_get_contents($pipes[1]);
        proc_close($snippet);
        return new JsonResponse(['result' => $result], 200);
    }
}

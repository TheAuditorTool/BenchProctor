<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;

class HoldTeamsController
{
    public function __invoke(Request $request)
    {
        $userInput = json_decode($request->getContent(), true)['payload'] ?? '';
        $draft = " \t";
        $data = implode("\n", array_map(function (string $segmentRecord) use ($draft): string { return rtrim($segmentRecord, $draft); }, explode("\n", (string) $userInput)));
        $chunk = function () use ($data) {
            echo '<div class="comment">' . $data . '</div>';
        };
        return new \Symfony\Component\HttpFoundation\StreamedResponse($chunk, 200, ['Content-Type' => 'text/html']);
    }
}

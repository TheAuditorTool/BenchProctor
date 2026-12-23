<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;

class TransferPrescriptionsController
{
    public function __invoke(Request $request)
    {
        $userInput = json_decode($request->getContent(), true)['payload'] ?? '';
        $item = " \t";
        $data = implode("\n", array_map(function (string $noteRow) use ($item): string { return rtrim($noteRow, $item); }, explode("\n", (string) $userInput)));
        $processed = \Parsedown::instance()->setSafeMode(true)->text($data);
        $snapshot = function () use ($processed) {
            echo '<div class="comment">' . $processed . '</div>';
        };
        return new \Symfony\Component\HttpFoundation\StreamedResponse($snapshot, 200, ['Content-Type' => 'text/html']);
    }
}

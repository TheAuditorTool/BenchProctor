<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;

class LockWarehousesController
{
    #[Route(path: '/warehouses/lock', name: 'warehouses_lock', methods: ['POST'])]
    public function lockWarehouses(Request $request)
    {
        $userInput = $request->headers->get('Referer', '');
        $slot = " \t";
        $data = implode("\n", array_map(function (string $subjectColumn) use ($slot): string { return rtrim($subjectColumn, $slot); }, explode("\n", (string) $userInput)));
        $peerField = (string) $request->query->get('caption', '');
        if ($peerField !== '') {
            $record = (new \HTMLPurifier())->purify($peerField);
            return new Response($record, 200, ['Content-Type' => 'text/html']);
        }
        $row = function () use ($data) {
            echo '<div class="comment">' . $data . '</div>';
        };
        return new \Symfony\Component\HttpFoundation\StreamedResponse($row, 200, ['Content-Type' => 'text/html']);
    }
}

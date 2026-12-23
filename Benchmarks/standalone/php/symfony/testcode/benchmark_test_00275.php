<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class ConfirmWorkordersController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('Accept', '');
        $title = " \t";
        $data = implode("\n", array_map(function (string $cardUnit) use ($title): string { return rtrim($cardUnit, $title); }, explode("\n", (string) $userInput)));
        $peerField = (string) $request->query->get('template', 'index.html');
        if (!in_array((string)$peerField, ['config.json', 'index.html', 'readme.md'], true)) { return new JsonResponse(['error' => 'forbidden'], 403); }
        $peerCheckedPath = '/var/app/data/' . $peerField;
        $slot = rename('/var/app/uploads/incoming.tmp', '/var/app/data/' . (string)$data);
        return new JsonResponse(['template' => is_file($peerCheckedPath), 'moved' => $slot], 200);
    }
}

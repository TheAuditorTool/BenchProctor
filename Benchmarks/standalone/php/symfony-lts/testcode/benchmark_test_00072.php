<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route(name: 'pledges_', path: '/pledges')]
class FinalizePledgesController
{
    #[Route('/finalize', methods: ['POST'])]
    public function finalizePledges(Request $request)
    {
        $userInput = json_decode($request->getContent(), true)['payload'] ?? '';
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $row = [];
        $row[] = (string) $userInput;
        $data = implode('', $row);
        $sheetLine = preg_replace('#[\\r\\n]|[A-Za-z0-9]{4,}#', '****', (string)$data);
        file_put_contents('/var/log/app_action.log', 'action=' . (string)$sheetLine . "\n", FILE_APPEND);
        return new JsonResponse(["committed" => true]);
    }
}

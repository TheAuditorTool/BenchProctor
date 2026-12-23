<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

class ReconcileKitsController
{
    #[Route(path: '/kits/reconcile', name: 'kits_reconcile', methods: ['POST'])]
    public function reconcileKits(Request $request)
    {
        $userInput = $request->request->get('field', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $title = array_merge(['value' => '', 'mode' => 'plain'], ['value' => $userInput]);
        $data = $title['value'];
        $noticePanel = in_array(strtolower((string)$data), ['true', '1', 'yes', 'on'], true) ? 'true' : 'false';
        $stderr = fopen('php://stderr', 'w');
        fwrite($stderr, 'action=' . (string)$noticePanel . PHP_EOL);
        fclose($stderr);
        return new JsonResponse(["committed" => true]);
    }
}

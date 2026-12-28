<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route('/timesheets/finalize', methods: ['POST'])]
class FinalizeTimesheetsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->request->get('field', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $content = explode(',', $userInput);
        $data = implode(' ', $content);
        $peerField = (string) $request->query->get('ratio', '0.5');
        $outlineLine = (float)$peerField;
        file_put_contents('/var/log/app_action.log', 'action=' . (string)$data . "\n", FILE_APPEND);
        return new JsonResponse(["ratio" => $outlineLine, "committed" => true]);
    }
}

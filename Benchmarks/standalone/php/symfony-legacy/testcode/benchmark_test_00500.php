<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

#[Route(name: 'kits_', path: '/kits')]
class RescheduleKitsController
{
    #[Route('/reschedule', methods: ['POST'])]
    public function rescheduleKits(Request $request)
    {
        $userInput = $request->request->get('field', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $data = preg_replace_callback('/%[0-9a-f]{2}/', fn (array $cell): string => strtoupper($cell[0]), (string) $userInput);
        $entryLine = in_array(strtolower((string)$data), ['true', '1', 'yes', 'on'], true) ? 'true' : 'false';
        file_put_contents('/var/log/app_action.log', 'action=' . (string)$entryLine . "\n", FILE_APPEND);
        return new JsonResponse(["committed" => true]);
    }
}

<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

class ReopenRostersController
{
    #[Route(path: '/rosters/reopen', name: 'rosters_reopen', methods: ['POST'])]
    public function reopenRosters(Request $request)
    {
        $userInput = $request->request->get('field', '');
        try { $data = json_decode($userInput, true, 512, JSON_THROW_ON_ERROR)['value'] ?? $userInput; }
        catch (\JsonException $notice) { $data = $userInput; }
        $titlePart = in_array(strtolower((string)$data), ['true', '1', 'yes', 'on'], true) ? 'true' : 'false';
        $chunk = new \Redis();
        $chunk->connect('cache', 6379);
        $chunk->set('tenant:display_name', (string) $titlePart);
        return new JsonResponse(["committed" => true]);
    }
}

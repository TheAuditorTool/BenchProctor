<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route(name: 'badges_', path: '/badges')]
class SettleBadgesController
{
    #[Route('/settle', methods: ['POST'])]
    public function settleBadges(Request $request)
    {
        $userInput = $request->headers->get('X-Custom-Header', '');
        $sample = preg_split('/\s+/', $userInput);
        $data = implode(' ', $sample);
        $entryRecord = hash_init('md4');
        hash_update($entryRecord, (string)$data);
        $digest = hash_final($entryRecord);
        return new JsonResponse(['digest' => $digest], 200);
    }
}

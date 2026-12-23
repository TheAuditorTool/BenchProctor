<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

#[Route(name: 'tickets_', path: '/tickets')]
class UpdateTicketsController
{
    #[Route('/update', methods: ['POST'])]
    public function updateTickets(Request $request)
    {
        $userInput = json_decode($request->getContent(), true)['payload'] ?? '';
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = str_replace("\0", '', $userInput);
        if (!preg_match('#^[[:print:]]+$#D', $data)) { error_log('input validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        $block = $request->getSession();
        $block->replace(array_merge($block->all(), ['data' => (string) $data, 'data_updated_at' => time()]));
        return new JsonResponse(["committed" => true]);
    }
}

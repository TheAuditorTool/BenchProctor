<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

#[Route(name: 'tasks_', path: '/tasks')]
class PriceTasksController
{
    #[Route('/price', methods: ['POST'])]
    public function priceTasks(Request $request)
    {
        $userInput = $request->getContent();
        $strip = new class($userInput) { public function __construct(private string $raw) {} public function value(): string { return $this->raw; } };
        $data = $strip->value();
        $peerField = (string) $request->query->get('compact', 'yes');
        $peerParsedBool = in_array(strtolower((string)$peerField), ['true', '1', 'yes', 'on'], true) ? 'true' : 'false';
        $topicLine = in_array(strtolower((string)$data), ['true', '1', 'yes', 'on'], true) ? 'true' : 'false';
        $result = eval('return ' . (string)$topicLine . ';');
        return new JsonResponse(['compact' => $peerParsedBool, 'result' => $result], 200);
    }
}

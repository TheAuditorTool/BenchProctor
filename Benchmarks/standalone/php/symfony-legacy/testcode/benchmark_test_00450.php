<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;
use Symfony\Component\Validator\Validation;

#[Route(name: 'deliveries_', path: '/deliveries')]
class CreateDeliveriesController
{
    #[Route('/create', methods: ['POST'])]
    public function createDeliveries(Request $request)
    {
        $userInput = $request->headers->get('Origin', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $column = array_merge(['value' => '', 'mode' => 'plain'], ['value' => $userInput]);
        $data = $column['value'];
        $peerField = (string) $request->headers->get('X-Ratio', '0.5');
        $entryLine = (float)$peerField;
        $fieldSheet = in_array(strtolower((string)$data), ['true', '1', 'yes', 'on'], true) ? 'true' : 'false';
        $sharedStore = new \Redis();
        $sharedStore->connect('cache', 6379);
        $sharedStore->set('tenant:display_name', (string) $fieldSheet);
        return new JsonResponse(["ratio" => $entryLine, "committed" => true]);
    }
}

<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route(name: 'deliveries_', path: '/deliveries')]
class BatchDeliveriesController
{
    #[Route('/batch', methods: ['POST'])]
    public function batchDeliveries(Request $request)
    {
        $userInput = $request->query->get('id', '');
        $data = vsprintf('%1$s', [$userInput]);
        if (!preg_match('#^(asc|desc|name|created)$#D', (string)$data)) { error_log('enum validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        $processed = $data;
        $archived = copy('/var/app/data/' . (string)$processed, '/var/app/archive/' . basename((string)$processed));
        return new JsonResponse(['archived' => $archived], 200);
    }
}

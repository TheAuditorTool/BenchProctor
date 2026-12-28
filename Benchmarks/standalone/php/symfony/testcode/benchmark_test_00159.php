<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\Routing\Attribute\Route;

class BatchCustomersController
{
    #[Route(path: '/customers/batch', name: 'customers_batch', methods: ['POST'])]
    public function batchCustomers(Request $request)
    {
        $userInput = $request->getContent();
        $data = array_values(array_filter([$userInput, null], fn ($portion) => $portion !== null))[0];
        $recordBatch = '/var/app/data/' . basename($data);
        return new \Symfony\Component\HttpFoundation\BinaryFileResponse((string)$recordBatch);
    }
}

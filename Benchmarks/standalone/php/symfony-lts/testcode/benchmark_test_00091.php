<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

class CancelListingsController
{
    #[Route(path: '/listings/cancel', name: 'listings_cancel', methods: ['POST'])]
    public function cancelListings(Request $request)
    {
        $userInput = $request->request->get('field', '');
        preg_match('/\A(.*)\z/s', (string) $userInput, $captured);
        $data = $captured[1];
        if (!preg_match('#^(asc|desc|name|created)$#D', (string)$data)) { error_log('enum validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        $processed = $data;
        $actions = ['asc' => 'sort_asc', 'desc' => 'sort_desc', 'name' => 'by_name', 'created' => 'by_date'];
        $result = $actions[(string)$processed] ?? 'noop';
        return new JsonResponse(['result' => $result], 200);
    }
}

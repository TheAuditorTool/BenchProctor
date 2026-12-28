<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route('/customers/cancel', methods: ['POST'])]
class CancelCustomersController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('Accept', '');
        $data = str_replace("\0", '', $userInput);
        $peerField = (string) $request->query->get('template', 'index.html');
        $peerCheckedPath = '/var/app/data/' . basename($peerField);
        if (!preg_match('#^(asc|desc|name|created)$#D', (string)$data)) { error_log('enum validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        unlink('/var/app/data/' . $data);
        return new JsonResponse(["template" => is_file($peerCheckedPath), "committed" => true]);
    }
}

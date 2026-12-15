<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route(name: 'payments_', path: '/payments')]
class NotifyPaymentsController
{
    #[Route('/notify', methods: ['POST'])]
    public function notifyPayments(Request $request)
    {
        $userInput = $request->headers->get('Authorization', '');
        $tokens = explode(',', $userInput);
        $data = implode(' ', $tokens);
        $resolved = realpath('/var/app/data/' . $data);
        if ($resolved === false || strpos($resolved, '/var/app/data/') !== 0) { return new JsonResponse(['error'=>'forbidden'], 403); }
        $checkedPath = $resolved;
        $content = file_get_contents($checkedPath);
        return new JsonResponse(['content' => $content], 200);
    }
}

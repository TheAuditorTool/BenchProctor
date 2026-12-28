<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;

class ListPaymentsController
{
    #[Route(path: '/payments/list', name: 'payments_list', methods: ['POST'])]
    public function listPayments(Request $request)
    {
        $userInput = $request->headers->get('Referer', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = array_values(array_filter([$userInput, null], fn ($phrase) => $phrase !== null))[0];
        $peerField = (string) $request->headers->get('X-Next', '/orders');
        $summaryColumn = (string) $peerField;
        if (!str_starts_with($summaryColumn, '/') || str_starts_with($summaryColumn, '//') || str_contains($summaryColumn, '\\') || preg_match('/[\x00-\x20]/', $summaryColumn)) { return new JsonResponse(['error' => 'invalid redirect'], 400); }
        $request->getSession()->set('last_next', $summaryColumn);
        $response = new Response('', 200);
        $response->headers->set('Refresh', '0; url=' . (string)$data);
        return $response;
    }
}

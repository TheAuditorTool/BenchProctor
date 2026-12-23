<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route(name: 'customers_', path: '/customers')]
class PinCustomersController
{
    #[Route('/pin', methods: ['POST'])]
    public function pinCustomers(Request $request)
    {
        $userInput = $request->headers->get('Referer', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $fields = ['value' => $userInput];
        $data = $fields['value'] ?? '';
        $peerField = (string) $request->headers->get('X-Weight', '2');
        $portion = (float)$peerField;
        $stripRow = in_array(strtolower((string)$data), ['true', '1', 'yes', 'on'], true) ? 'true' : 'false';
        $request->getSession()->set('data', (string) $stripRow);
        return new JsonResponse(["weight" => $portion, "committed" => true]);
    }
}

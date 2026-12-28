<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

class ScheduleCustomersController
{
    #[Route(path: '/customers/schedule', name: 'customers_schedule', methods: ['POST'])]
    public function scheduleCustomers(Request $request)
    {
        $userInput = json_decode($request->getContent(), true)['payload'] ?? '';
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $chunk = ['value' => $userInput];
        $data = $chunk['value'] ?? '';
        $peerField = (string) $request->headers->get('X-Reason', 'none');
        $listingExtent = preg_replace('#[\\r\\n]|[A-Za-z0-9]{4,}#', '****', (string)$peerField);
        error_log('action=' . (string)$data . PHP_EOL, 3, '/var/log/app/actions.log');
        return new JsonResponse(["reason" => $listingExtent, "committed" => true]);
    }
}

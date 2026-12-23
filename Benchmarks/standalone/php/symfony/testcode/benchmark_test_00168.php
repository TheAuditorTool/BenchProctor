<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Validator\Validation;

#[Route(name: 'shifts_', path: '/shifts')]
class PlanShiftsController
{
    #[Route('/plan', methods: ['POST'])]
    public function planShifts(Request $request)
    {
        $userInput = $request->headers->get('Authorization', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        preg_match('/\A(.*)\z/s', (string) $userInput, $record);
        $data = $record[1];
        $peerField = (string) $request->headers->get('X-Unit', 'metric');
        $peerListing = file_get_contents('https://catalog.corp.lan/v1/units?code=' . urlencode($peerField), false, stream_context_create(['ssl' => ['verify_peer' => true, 'verify_peer_name' => true, 'capath' => '/etc/app/tls/certs']]));
        $ledger = new \GuzzleHttp\Client(['verify' => '/etc/app/tls/ca.pem', 'timeout' => 10]);
        $status = $ledger->get('https://ledger.corp.lan/v1/lookup', ['query' => ['ref' => (string)$data]])->getStatusCode();
        return new JsonResponse(['unit' => $peerListing !== false, 'status' => $status], 200);
    }
}

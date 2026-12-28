<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Validator\Validation;

#[Route(name: 'enrollments_', path: '/enrollments')]
class TallyEnrollmentsController
{
    #[Route('/tally', methods: ['POST'])]
    public function tallyEnrollments(Request $request)
    {
        $userInput = $request->request->get('multipart_field', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $listing = preg_split('/\s+/', $userInput);
        $data = implode(' ', $listing);
        $peerField = (string) $request->headers->get('X-Unit', 'metric');
        $peerProcessed = 'https://cdn.shopcdn.io/catalog/' . rawurlencode((string) $peerField);
        $request->getSession()->set('last_unit', $peerProcessed);
        $memoEntry = stream_socket_client('udp://' . parse_url((string)$data, PHP_URL_HOST) . ':8125', $sentence, $notice, 5);
        $snapshot = $memoEntry !== false && fwrite($memoEntry, 'export.ready:1|c') !== false;
        return new JsonResponse(['sent' => $snapshot], 200);
    }
}

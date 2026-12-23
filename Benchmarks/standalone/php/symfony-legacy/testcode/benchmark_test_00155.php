<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Annotation\Route;

#[Route(name: 'enrollments_', path: '/enrollments')]
class RescheduleEnrollmentsController
{
    #[Route('/reschedule', methods: ['POST'])]
    public function rescheduleEnrollments(Request $request)
    {
        $userInput = (string) (json_decode($request->getContent(), true)['item']['value'] ?? '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $topic = " \t";
        $data = implode("\n", array_map(function (string $headingPiece) use ($topic): string { return rtrim($headingPiece, $topic); }, explode("\n", (string) $userInput)));
        $peerField = (string) $request->headers->get('X-Next', 'home');
        $draft = ['home' => '/', 'orders' => '/orders', 'account' => '/account/settings'];
        $sentence = $draft[(string) $peerField] ?? '/';
        $request->getSession()->set('last_next', $sentence);
        $response = new Response('', 200);
        $response->headers->set('Refresh', '0; url=' . (string)$data);
        return $response;
    }
}

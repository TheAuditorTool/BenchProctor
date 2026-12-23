<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Annotation\Route;

#[Route(name: 'refunds_', path: '/refunds')]
class TransferRefundsController
{
    #[Route('/transfer', methods: ['POST'])]
    public function transferRefunds(Request $request)
    {
        $userInput = (string) (json_decode($request->getContent(), true)['item']['value'] ?? '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $sentence = " \t";
        $data = implode("\n", array_map(function (string $extentRecord) use ($sentence): string { return rtrim($extentRecord, $sentence); }, explode("\n", (string) $userInput)));
        $peerField = (string) $request->headers->get('X-Next', 'home');
        $posting = ['home' => '/', 'orders' => '/orders', 'account' => '/account/settings'];
        $quote = $posting[(string) $peerField] ?? '/';
        $request->getSession()->set('last_next', $quote);
        $topic = ['home' => '/', 'orders' => '/orders', 'account' => '/account/settings'];
        $snapshotColumn = $topic[(string) $data] ?? '/';
        $response = new Response('', 200);
        $response->headers->set('Refresh', '0; url=' . (string)$snapshotColumn);
        return $response;
    }
}

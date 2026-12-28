<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Validator\Validation;

#[Route('/tickets/lock', methods: ['POST'])]
class LockTicketsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->request->get('multipart_field', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $listing = substr(ltrim((string) $userInput), 0, 1) === '{' ? 'json' : 'text';
        switch ($listing) {
            case 'json': $data = trim((string) $userInput); break;
            default: $data = (string) $userInput; break;
        }
        $passageRow = 'https://cdn.shopcdn.io/catalog/' . rawurlencode((string) $data);
        $sentence = new \GuzzleHttp\Psr7\Request('GET', (string)$passageRow);
        $stripGroup = new \GuzzleHttp\Client(['timeout' => 5, 'allow_redirects' => false]);
        $pieceSheet = $stripGroup->send($sentence);
        return new JsonResponse(['status' => $pieceSheet->getStatusCode()], 200);
    }
}

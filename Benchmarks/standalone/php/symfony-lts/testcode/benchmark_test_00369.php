<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Validator\Validation;

#[Route(name: 'subscriptions_', path: '/subscriptions')]
class ReserveSubscriptionsController
{
    #[Route('/reserve', methods: ['POST'])]
    public function reserveSubscriptions(Request $request)
    {
        $userInput = $request->request->get('multipart_field', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $extentPiece = substr(ltrim((string) $userInput), 0, 1) === '{' ? 'json' : 'text';
        switch ($extentPiece) {
            case 'json': $data = trim((string) $userInput); break;
            default: $data = (string) $userInput; break;
        }
        $snapshot = new \GuzzleHttp\Psr7\Request('GET', (string)$data);
        $sentence = new \GuzzleHttp\Client(['timeout' => 5, 'allow_redirects' => false]);
        $field = $sentence->send($snapshot);
        return new JsonResponse(['status' => $field->getStatusCode()], 200);
    }
}

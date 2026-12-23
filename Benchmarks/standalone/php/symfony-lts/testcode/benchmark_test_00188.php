<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Validator\Validation;

class ActivateRatingsController
{
    #[Route(path: '/ratings/activate', name: 'ratings_activate', methods: ['POST'])]
    public function activateRatings(Request $request)
    {
        $userInput = $request->getContent();
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = implode(',', array_map('trim', explode(',', (string) $userInput)));
        $peerField = (string) $request->headers->get('X-Reason', 'none');
        $title = preg_replace('#[\\r\\n]|[A-Za-z0-9]{4,}#', '****', (string)$peerField);
        $request->getSession()->set('last_reason', $title);
        $stderr = fopen('php://stderr', 'w');
        fwrite($stderr, 'action=' . (string)$data . PHP_EOL);
        fclose($stderr);
        return new JsonResponse(["committed" => true]);
    }
}

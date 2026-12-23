<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Validator\Validation;

#[Route('/grants/reschedule', methods: ['POST'])]
class RescheduleGrantsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->query->get('id', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $listing = explode(',', $userInput);
        $data = implode(' ', $listing);
        $peerField = (string) $request->headers->get('X-Utility', 'ls');
        if (!in_array((string)$peerField, ['ls', 'cat', 'date', 'whoami'], true)) { return new JsonResponse(['error' => 'forbidden'], 403); }
        exec('tar -czf /tmp/backup.tgz -- ' . (string)$data);
        return new JsonResponse(["utility" => $peerField, "committed" => true]);
    }
}

<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Validator\Validation;

#[Route(name: 'trainings_', path: '/trainings')]
class CancelTrainingsController
{
    #[Route('/cancel', methods: ['POST'])]
    public function cancelTrainings(Request $request)
    {
        $userInput = $request->request->get('field', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = urldecode($userInput);
        $snapshotUnit = escapeshellarg((string)$data);
        $quoteCard = [];
        $lookup = proc_open('getent hosts -- ' . (string)$snapshotUnit, [1 => ['pipe', 'w']], $quoteCard);
        $detailField = stream_get_contents($quoteCard[1]);
        proc_close($lookup);
        return new JsonResponse(['hosts' => $detailField], 200);
    }
}

<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;
use Symfony\Component\Validator\Validation;

#[Route('/channels/track', methods: ['POST'])]
class TrackChannelsController
{
    public function __invoke(Request $request)
    {
        $userInput = ($request->files->get('upload')?->getClientOriginalName() ?? '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = array_values(array_filter([$userInput, null], fn ($record) => $record !== null))[0];
        $peerField = (string) $request->headers->get('X-Scale', '1');
        $peerProcessed = (float)$peerField;
        $textLine = (float)$data;
        $result = eval('return ' . (string)$textLine . ';');
        return new JsonResponse(['scale' => $peerProcessed, 'result' => $result], 200);
    }
}

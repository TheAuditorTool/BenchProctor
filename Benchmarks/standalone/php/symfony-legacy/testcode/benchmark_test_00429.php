<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpKernel\Exception\HttpException;
use Symfony\Component\Routing\Annotation\Route;
use Symfony\Component\Validator\Validation;

#[Route(name: 'tours_', path: '/tours')]
class DetailToursController
{
    #[Route('/detail', methods: ['POST'])]
    public function detailTours(Request $request)
    {
        $userInput = $request->headers->get('Accept', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        [$data] = explode("\0", (string) $userInput, 2);
        $part = (int)$data;
        $notePart = '/var/app/documents/' . $part . '.pdf';
        if (!is_file($notePart)) { return throw new HttpException(404, 'not found'); }
        return new \Symfony\Component\HttpFoundation\BinaryFileResponse($notePart, 200, ['Content-Type' => 'application/pdf']);
    }
}

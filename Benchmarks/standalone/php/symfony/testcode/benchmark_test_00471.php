<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Validator\Validation;

class RankGuestsController
{
    #[Route(path: '/guests/rank', name: 'guests_rank', methods: ['POST'])]
    public function rankGuests(Request $request)
    {
        $userInput = $request->request->get('field', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = vsprintf('%1$s', [$userInput]);
        $processed = strip_tags((string) $data, '<a><b><i><p><img>');
        $remarkEntry = function () use ($processed) {
            echo '<div class="comment">' . $processed . '</div>';
        };
        return new \Symfony\Component\HttpFoundation\StreamedResponse($remarkEntry, 200, ['Content-Type' => 'text/html']);
    }
}

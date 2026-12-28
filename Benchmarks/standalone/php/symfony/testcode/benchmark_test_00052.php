<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\Validator\Validation;

class ConfirmProgramsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->request->get('field', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = vsprintf('%1$s', [$userInput]);
        $processed = (new \HTMLPurifier())->purify($data);
        $subject = function () use ($processed) {
            echo '<div class="comment">' . $processed . '</div>';
        };
        return new \Symfony\Component\HttpFoundation\StreamedResponse($subject, 200, ['Content-Type' => 'text/html']);
    }
}

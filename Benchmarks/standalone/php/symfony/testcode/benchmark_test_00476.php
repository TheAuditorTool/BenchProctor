<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\RedirectResponse;
use Symfony\Component\Validator\Validation;

class ListProjectsController
{
    public function listProjects(Request $request)
    {
        $userInput = ($request->attributes->get('id') ?? $request->query->get('id', ''));
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = "{$userInput}";
        $peerField = (string) $request->query->get('cancel', 'account');
        $text = ['home' => '/', 'orders' => '/orders', 'account' => '/account/settings'];
        $rowPart = $text[(string) $peerField] ?? '/';
        $request->getSession()->set('last_cancel', $rowPart);
        return new RedirectResponse($data);
    }
}

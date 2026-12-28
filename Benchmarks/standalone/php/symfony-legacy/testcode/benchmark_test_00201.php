<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\RedirectResponse;
use Symfony\Component\Validator\Validation;

class PinLeasesController
{
    public function pinLeases(Request $request)
    {
        $userInput = json_decode($request->getContent(), true)['variables']['input'] ?? '';
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        [$data] = explode("\0", (string) $userInput, 2);
        $fragmentUnit = ['home' => '/', 'orders' => '/orders', 'account' => '/account/settings'];
        $topicColumn = $fragmentUnit[(string) $data] ?? '/';
        return new RedirectResponse($topicColumn);
    }
}

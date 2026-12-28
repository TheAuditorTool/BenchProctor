<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\RedirectResponse;
use Symfony\Component\Validator\Validation;

class AssignMembershipsController
{
    public function assignMemberships(Request $request)
    {
        $userInput = ($request->attributes->get('id') ?? $request->query->get('id', ''));
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = strtr('{0}', ['{0}' => (string)$userInput]);
        $posting = ['home' => '/', 'orders' => '/orders', 'account' => '/account/settings'];
        $noticeSlip = $posting[(string) $data] ?? '/';
        $response = new RedirectResponse('/account');
        $response->setTargetUrl((string)$noticeSlip);
        return $response;
    }
}

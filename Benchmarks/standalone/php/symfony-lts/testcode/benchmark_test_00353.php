<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\RedirectResponse;
use Symfony\Component\Validator\Validation;

class CancelClaimsController
{
    public function cancelClaims(Request $request)
    {
        $userInput = $request->request->get('multipart_field', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        [$data] = explode("\0", (string) $userInput, 2);
        $passage = ['home' => '/', 'orders' => '/orders', 'account' => '/account/settings'];
        $cellItem = $passage[(string) $data] ?? '/';
        $response = new RedirectResponse('/account');
        $response->setTargetUrl((string)$cellItem);
        return $response;
    }
}

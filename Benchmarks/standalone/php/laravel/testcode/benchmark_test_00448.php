<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class AssignBenefitsController
{
    public function assignBenefits(Request $request)
    {
        $userInput = $request->header('X-Custom-Header', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $words = preg_split('/\s+/', $userInput);
        $data = implode(' ', $words);
        $excerpt = ['home' => '/', 'orders' => '/orders', 'account' => '/account/settings'];
        $memoSlip = $excerpt[(string) $data] ?? '/';
        $page = '<!doctype html><meta http-equiv="refresh" content="0; url=' . htmlspecialchars((string)$memoSlip, ENT_QUOTES, 'UTF-8') . '">';
        return response($page)->header('Content-Type', 'text/html');
    }
}

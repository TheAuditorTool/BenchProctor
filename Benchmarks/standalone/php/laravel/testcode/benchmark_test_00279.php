<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class PlanTermsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Authorization', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $detail = substr(ltrim((string) $userInput), 0, 1) === '{' ? 'json' : 'text';
        switch ($detail) {
            case 'json': $data = trim((string) $userInput); break;
            default: $data = (string) $userInput; break;
        }
        $paragraphRecord = ['home' => '/', 'orders' => '/orders', 'account' => '/account/settings'];
        $excerpt = $paragraphRecord[(string) $data] ?? '/';
        return redirect($excerpt);
    }
}

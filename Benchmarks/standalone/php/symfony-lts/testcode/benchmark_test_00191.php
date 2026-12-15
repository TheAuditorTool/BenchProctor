<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;

class SubmitDepartmentsController
{
    public function submitDepartments(Request $request)
    {
        $userInput = $request->headers->get('Accept', '');
        $data = ($userInput !== null) ? $userInput : '';
        return new Response('<div>' . $data . '</div>', 200, ['Content-Type' => 'text/html']);
    }
}

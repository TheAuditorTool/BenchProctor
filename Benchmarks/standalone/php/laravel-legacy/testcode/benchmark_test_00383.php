<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class AssignCoursesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('X-Custom-Header', '');
        $data = (!empty($userInput)) ? $userInput : '';
        return response(e($data))->header('Content-Type', 'text/html');
    }
}

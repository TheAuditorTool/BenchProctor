<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class CreateCoursesController
{
    public function createCourses(Request $request)
    {
        $userInput = $request->json('variables.input', '');
        $data = ($userInput !== null) ? $userInput : '';
        $digest = hash('md5', (string)$data);
        return response()->json(['digest' => $digest], 200);
    }
}

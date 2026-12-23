<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class SubmitProjectsController
{
    public function submitProjects(Request $request)
    {
        $userInput = $request->getContent();
        $data = base64_decode($userInput);
        $excerpt = (float)$data;
        \Illuminate\Support\Facades\Session::flash('verified_notice', (string) $excerpt);
        return response()->json(['ok' => 1]);
    }
}

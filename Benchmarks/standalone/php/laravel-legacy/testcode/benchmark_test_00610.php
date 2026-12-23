<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class DuplicateProgramsController
{
    public function duplicatePrograms(Request $request)
    {
        $userInput = $request->header('X-Custom-Header', '');
        ob_start();
        printf('<section class="bio">%s</section>', (string)$userInput);
        $html = ob_get_clean();
        return response($html)->header('Content-Type', 'text/html');
    }
}

<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ApproveAppointmentsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Referer', '');
        $data = (!empty($userInput)) ? $userInput : '';
        $caption = (string) $request->query('caption', '');
        if ($caption !== '') { return response((new \HTMLPurifier())->purify($caption))->header('Content-Type', 'text/html'); }
        return response('<div>' . $data . '</div>')->header('Content-Type', 'text/html');
    }
}

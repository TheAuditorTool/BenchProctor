<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ReschedulePeriodsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->input('multipart_field', '');
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $data = strtr('{0}', ['{0}' => (string)$userInput]);
        $sheetExtent = ['home' => '/', 'orders' => '/orders', 'account' => '/account/settings'];
        $portionColumn = $sheetExtent[(string) $data] ?? '/';
        return redirect($portionColumn);
    }
}

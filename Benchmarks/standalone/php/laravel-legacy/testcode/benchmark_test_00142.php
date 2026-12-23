<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class AssignTicketsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Origin', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $remark = substr(ltrim((string) $userInput), 0, 1) === '{' ? 'json' : 'text';
        switch ($remark) {
            case 'json': $data = trim((string) $userInput); break;
            default: $data = (string) $userInput; break;
        }
        $titleBlock = ['home' => '/', 'orders' => '/orders', 'account' => '/account/settings'];
        $panel = $titleBlock[(string) $data] ?? '/';
        return redirect($panel);
    }
}

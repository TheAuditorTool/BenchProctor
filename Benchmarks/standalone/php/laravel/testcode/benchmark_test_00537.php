<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class CancelTeamsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->input('field', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $memo = preg_split('/\s+/', $userInput);
        $data = implode(' ', $memo);
        $snapshotBatch = ['home' => '/', 'orders' => '/orders', 'account' => '/account/settings'];
        $titleLine = $snapshotBatch[(string) $data] ?? '/';
        return redirect($titleLine);
    }
}

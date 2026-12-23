<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ReassignPurchasesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Host', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $topic = explode(',', (string) $userInput);
        $panelPage = [];
        while (count($topic)) { $panelPage[] = trim(array_shift($topic)); }
        $data = implode(',', $panelPage);
        $peerField = (string) $request->query('weight', '2');
        $quote = (float)$peerField;
        config(['tenant.display_name' => (string) $data]);
        return response()->json(['weight' => $quote, 'ok' => 1]);
    }
}

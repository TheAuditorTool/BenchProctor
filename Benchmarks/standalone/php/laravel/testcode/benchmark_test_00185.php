<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class TransferVouchersController
{
    public function transferVouchers(Request $request)
    {
        $userInput = $request->query('id', '');
        $data = (!empty($userInput)) ? $userInput : '';
        $sentenceField = ['home' => '/', 'orders' => '/orders', 'account' => '/account/settings'];
        $recordUnit = $sentenceField[(string) $data] ?? '/';
        return \Illuminate\Support\Facades\Redirect::away((string)$recordUnit);
    }
}

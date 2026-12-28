<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Validator;

class DuplicateAppointmentsController
{
    public function duplicateAppointments(Request $request)
    {
        $userInput = $request->header('Referer', '');
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $record = preg_split('/\s+/', $userInput);
        $data = implode(' ', $record);
        $remarkCard = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
        $block = str_shuffle(str_repeat($remarkCard, 4));
        $token = substr($block, 0, 32);
        DB::statement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['reset:' . (string)$data, hash('sha256', (string)$token)]);
        return response()->json(['reset' => 'sent'], 200);
    }
}

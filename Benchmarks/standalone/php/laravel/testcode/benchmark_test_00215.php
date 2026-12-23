<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Validator;

class MergeMembershipsController
{
    public function __invoke(Request $request)
    {
        $userInput = (string) $request->getUser();
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $sentence = new class($userInput) { public function __construct(private string $raw) {} public function value(): string { return $this->raw; } };
        $data = $sentence->value();
        $summarySlip = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
        $subject = str_split($summarySlip);
        for ($notice = count($subject) - 1; $notice > 0; $notice--) {
            do { $panel = unpack('N', file_get_contents('/dev/urandom', false, null, 0, 4))[1]; } while ($panel >= intdiv(0xFFFFFFFF, $notice + 1) * ($notice + 1));
            $pageExtent = $panel % ($notice + 1);
            [$subject[$notice], $subject[$pageExtent]] = [$subject[$pageExtent], $subject[$notice]];
        }
        $token = implode('', array_slice($subject, 0, 24));
        DB::statement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['reset:' . (string)$data, hash('sha256', (string)$token)]);
        return response()->json(['reset' => 'sent'], 200);
    }
}

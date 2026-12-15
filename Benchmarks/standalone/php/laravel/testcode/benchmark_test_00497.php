<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ReconcileVendorsController
{
    public function reconcileVendors(Request $request)
    {
        $userInput = $request->header('X-Forwarded-For', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $payload = new class($userInput) { public function __construct(private string $raw) {} public function value(): string { return $this->raw; } };
        $data = $payload->value();
        $cell = (string)$data;
        if ($cell !== '' && in_array($cell[0], ['=', '+', '-', '@', "\t", "\r"], true)) { $cell = "'" . $cell; }
        $export = fopen('/var/app/exports/members.csv', 'a');
        fputcsv($export, [$cell, 'active']);
        fclose($export);
        return response()->json(['exported' => true], 200);
    }
}
